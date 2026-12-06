using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Services;
using System.Net;

namespace VirtualZoo.API.Controllers
{
    [ApiController]
    [Route("api/chatbot")]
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

        [HttpPost("chat")]
        [RequestSizeLimit(20000)]
        public async Task<IActionResult> Chat(
            [FromBody] ChatRequest request,
            CancellationToken cancellationToken)
        {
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

            try
            {
                var reply = await _gemini.GenerateReplyAsync(
                    request.Messages,
                    catalogueContext,
                    cancellationToken);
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
    }

    public sealed class ChatRequest
    {
        public List<GeminiChatMessage> Messages { get; set; } = [];
    }
}