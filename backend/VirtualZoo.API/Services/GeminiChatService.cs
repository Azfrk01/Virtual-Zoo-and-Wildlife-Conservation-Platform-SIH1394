using System.Net.Http.Json;
using System.Text.Json;

namespace VirtualZoo.API.Services
{
    public sealed class GeminiChatService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        private const string SystemInstruction = """
        You are WildSphere's AI Wildlife Assistant, an accurate, helpful educational guide.
        Your primary focus is wildlife, animal biology, habitats, biodiversity, conservation,
        endangered and extinct species, ecosystems, and responsible human-wildlife coexistence.
        You also help visitors understand and navigate the WildSphere Virtual Zoo platform.
        WildSphere includes an animal explorer/catalogue, habitat information, extinct species,
        conservation information, educational learning content and quizzes, user profiles,
        saved animals/habitats, and an immersive zoo experience.
        Use the supplied live animal catalogue as the source of truth for which animals are
        currently listed in this installation. Do not invent platform records, user data,
        live sightings, or features. If a requested record is not in the supplied catalogue,
        say so and direct the visitor to the relevant WildSphere section.
        Answer in clear, accessible language. Match the user's language where practical,
        including English or Hinglish. Explain scientific terms simply. Be concise but useful.
        Distinguish established facts from uncertainty, and never claim that an extinct species
        is alive. Do not encourage touching, feeding, capturing, buying, or approaching wild animals.
        For wildlife emergencies, advise contacting local wildlife authorities or qualified rescuers.
        """;

        public GeminiChatService(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        public async Task<string> GenerateReplyAsync(
            IReadOnlyList<GeminiChatMessage> messages,
            string animalCatalogue,
            CancellationToken cancellationToken)
        {
            var apiKey = _configuration["GEMINI_API_KEY"];
            if (string.IsNullOrWhiteSpace(apiKey))
                throw new InvalidOperationException("The Gemini API key is not configured on the server.");

            var contents = messages.Select(message => new
            {
                role = message.Role == "assistant" ? "model" : "user",
                parts = new[] { new { text = message.Content } }
            }).ToArray();

            var payload = new
            {
                systemInstruction = new
                {
                    parts = new[]
                    {
                        new { text = SystemInstruction + "\n\nCurrent WildSphere animal catalogue:\n" + animalCatalogue }
                    }
                },
                contents,
                generationConfig = new
                {
                    temperature = 0.65,
                    maxOutputTokens = 850
                }
            };

            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");
            request.Headers.Add("x-goog-api-key", apiKey);
            request.Content = JsonContent.Create(payload);

            using var response = await _httpClient.SendAsync(request, cancellationToken);
            var responseBody = await response.Content.ReadAsStringAsync(cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                throw new HttpRequestException(
                    "Gemini API request failed.",
                    null,
                    response.StatusCode);
            }

            using var document = JsonDocument.Parse(responseBody);
            if (document.RootElement.TryGetProperty("candidates", out var candidates) &&
                candidates.GetArrayLength() > 0 &&
                candidates[0].TryGetProperty("content", out var content) &&
                content.TryGetProperty("parts", out var parts))
            {
                var answer = string.Join(
                    "",
                    parts.EnumerateArray()
                        .Where(part => part.TryGetProperty("text", out _))
                        .Select(part => part.GetProperty("text").GetString()));

                if (!string.IsNullOrWhiteSpace(answer))
                    return answer.Trim();
            }

            throw new InvalidOperationException("Gemini did not return a text response.");
        }
    }

    public sealed class GeminiChatMessage
    {
        public string Role { get; set; } = "";
        public string Content { get; set; } = "";
    }
}