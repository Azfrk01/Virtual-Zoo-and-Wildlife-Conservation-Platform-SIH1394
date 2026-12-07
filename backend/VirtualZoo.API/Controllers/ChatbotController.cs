using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Services;
using VirtualZoo.API.Models.Analytics;
using System.Net;

namespace VirtualZoo.API.Controllers
{
    [ApiController]
    [Route("api/chatbot")]
    [EnableRateLimiting("ai-chat")]
    public sealed class ChatbotController : ControllerBase
    {
        private readonly GeminiChatService _gemini;
        private readonly MongoDbContext _database;
        private readonly ILogger<ChatbotController> _logger;

        public ChatbotController(
            GeminiChatService gemini,
            MongoDbContext database,
            ILogger<ChatbotController> logger)
        {
            _gemini = gemini;
            _database = database;
            _logger = logger;
        }


        [HttpPost("identify")]
        [RequestSizeLimit(6000000)]
        [EnableRateLimiting("ai-image")]
        public async Task<IActionResult> IdentifyAnimal([FromBody] AnimalImageRequest request, CancellationToken cancellationToken)
        {
            if (string.IsNullOrWhiteSpace(request.ImageData) || request.ImageData.Length > 5600000)
                return BadRequest(new { message = "Choose an image smaller than 4 MB." });
            var allowedTypes = new[] { "image/jpeg", "image/png", "image/webp" };
            if (!allowedTypes.Contains(request.MimeType, StringComparer.OrdinalIgnoreCase))
                return BadRequest(new { message = "Use a JPG, PNG, or WebP image." });
            byte[] imageBytes;
            try { imageBytes = Convert.FromBase64String(request.ImageData); }
            catch (FormatException) { return BadRequest(new { message = "The uploaded image data is invalid." }); }
            if (imageBytes.Length == 0 || imageBytes.Length > 4 * 1024 * 1024)
                return BadRequest(new { message = "Choose an image smaller than 4 MB." });
            var timer = System.Diagnostics.Stopwatch.StartNew();
            try
            {
                var result = await _gemini.IdentifyAnimalAsync(request.MimeType.ToLowerInvariant(), request.ImageData, cancellationToken);
                timer.Stop();
                await TrackUsageAsync("image-identification", "image", timer.ElapsedMilliseconds, cancellationToken);
                return Ok(new { identification = result });
            }
            catch (InvalidOperationException exception)
            {
                _logger.LogError(exception, "WildSphere image identification configuration or response error.");
                return StatusCode(503, new { message = "Image identification is temporarily unavailable. Please try again later." });
            }
            catch (HttpRequestException exception)
            {
                _logger.LogWarning(exception, "Gemini image identification request failed.");
                var status = exception.StatusCode == HttpStatusCode.TooManyRequests ? StatusCodes.Status429TooManyRequests : StatusCodes.Status503ServiceUnavailable;
                return StatusCode(status, new { message = status == 429 ? "The AI quota is temporarily exhausted. Please try again later." : "The image identification service is temporarily unavailable." });
            }
        }

        [HttpPost("chat")]
        [RequestSizeLimit(20000)]
        public async Task<IActionResult> Chat(
            [FromBody] ChatRequest request,
            CancellationToken cancellationToken)
        {
            var allowedModes = new[] { "expert", "animal-facts", "conservation", "emergency", "education" };
            request.Mode = string.IsNullOrWhiteSpace(request.Mode) ? "expert" : request.Mode.Trim().ToLowerInvariant();
            if (!allowedModes.Contains(request.Mode))
                return BadRequest(new { message = "Choose a valid wildlife assistant mode." });

            if (request.Messages == null || request.Messages.Count == 0 || request.Messages.Count > 12)
                return BadRequest(new { message = "Send between 1 and 12 chat messages." });

            if (request.Messages.Any(message =>
                message == null ||
                (message.Role != "user" && message.Role != "assistant") ||
                string.IsNullOrWhiteSpace(message.Content) ||
                message.Content.Length > 2000))
            {
                return BadRequest(new { message = "A chat message is invalid or exceeds the 2,000-character limit." });
            }

            if (request.Messages[^1].Role != "user")
                return BadRequest(new { message = "The latest chat message must be from the user." });

            string catalogueContext;
            try
            {
                var animals = await _database.Animals
                    .Find(Builders<Animal>.Filter.Empty)
                    .Project(animal => new
                    {
                        animal.Name,
                        animal.ScientificName,
                        animal.ConservationStatus,
                        animal.Habitat,
                        animal.Region,
                        animal.IsExtinct,
                        animal.Description
                    })
                    .Limit(25)
                    .ToListAsync(cancellationToken);

                catalogueContext = animals.Count == 0
                    ? "The animal catalogue currently returned no records."
                    : string.Join("\n", animals.Select(animal =>
                        $"- {animal.Name} ({animal.ScientificName}); status: {animal.ConservationStatus}; habitat: {animal.Habitat}; region: {animal.Region}; extinct: {animal.IsExtinct}. {animal.Description}"));
            }
            catch (Exception exception)
            {
                _logger.LogWarning(exception, "Could not load the WildSphere animal catalogue for chatbot context.");
                catalogueContext = "The live animal catalogue could not be loaded for this request. Do not guess current catalogue records.";
            }

            var timer = System.Diagnostics.Stopwatch.StartNew();
            try
            {
                var reply = await _gemini.GenerateReplyAsync(
                    request.Messages,
                    catalogueContext,
                    request.Mode,
                    cancellationToken);
                timer.Stop();
                await TrackUsageAsync("chat", request.Mode, timer.ElapsedMilliseconds, cancellationToken);
                return Ok(new { reply });
            }
            catch (InvalidOperationException exception)
            {
                _logger.LogError(exception, "WildSphere chatbot configuration or response error.");
                return StatusCode(503, new { message = "The AI assistant is not configured correctly yet. Please try again later." });
            }
            catch (HttpRequestException exception)
            {
                _logger.LogWarning(exception, "Gemini API request failed.");
                var status = exception.StatusCode == HttpStatusCode.TooManyRequests
                    ? StatusCodes.Status429TooManyRequests
                    : StatusCodes.Status503ServiceUnavailable;
                var message = status == StatusCodes.Status429TooManyRequests
                    ? "The free Gemini API quota is temporarily exhausted. Please wait and try again."
                    : "Gemini is temporarily unavailable. Please try again shortly.";
                return StatusCode(status, new { message });
            }
        }

        // Store aggregate usage metadata only. Never persist prompts, uploaded images,
        // user identifiers, email addresses or IP addresses in analytics events.
        private async Task TrackUsageAsync(string feature, string mode, long durationMs, CancellationToken ct)
        {
            try
            {
                await _database.ChatbotUsageEvents.InsertOneAsync(new ChatbotUsageEvent {
                    Feature = feature, Mode = mode, Succeeded = true,
                    DurationMs = durationMs, CreatedAtUtc = DateTime.UtcNow
                }, cancellationToken: ct);
            }
            catch (Exception exception)
            {
                _logger.LogWarning(exception, "Could not record chatbot usage analytics.");
            }
        }
    }

    public sealed class ChatRequest
    {
        public List<GeminiChatMessage> Messages { get; set; } = [];
        public string Mode { get; set; } = "expert";
    }

    public sealed class AnimalImageRequest
    {
        public string MimeType { get; set; } = "";
        public string ImageData { get; set; } = "";
    }
}