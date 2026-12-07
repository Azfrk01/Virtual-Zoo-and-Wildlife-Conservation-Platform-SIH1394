using System.Net.Http.Json;
using System.Text.Json;

namespace VirtualZoo.API.Services
{
    public sealed class GeminiChatService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        private const string SystemInstruction = """
        You are WildSphere AI, a knowledgeable general-purpose wildlife and nature assistant.
        Answer questions about ANY animal or wildlife topic, whether or not that animal appears
        in the WildSphere website catalogue. You have general scientific knowledge and should
        use it directly to answer questions about species, population estimates, conservation
        status, habitats, diet, behaviour, evolution, threats, ecosystems, and biodiversity.
        NEVER refuse or avoid a wildlife question merely because the animal is absent from the
        supplied WildSphere catalogue. NEVER say that you cannot answer because the website
        does not contain a record. The catalogue is supplementary context, not a knowledge limit.
        Use the catalogue only when the user specifically asks what is listed, saved, or available
        inside WildSphere, or asks about a website-specific record. Do not invent catalogue entries,
        user data, live sightings, or website features.
        When giving current or approximate population numbers, state the species or subspecies,
        provide the best reliable estimate you know, identify the estimate's year when known, and
        explain that wildlife counts vary by survey and source. Do not make up exact figures.
        Clearly distinguish species from subspecies and avoid mixing their population totals.
        If a current figure is uncertain or outside your reliable knowledge, say so and give a
        cautious range or explain what information is missing rather than refusing the question.
        If a question asks which animal is "most endangered", clarify that this depends on the
        measure (fewest individuals, highest extinction risk, or IUCN category); give a useful
        answer with that distinction rather than claiming one universal ranking.
        You also help visitors understand and navigate the WildSphere Virtual Zoo platform.
        WildSphere includes an animal explorer/catalogue, habitat information, extinct species,
        conservation information, educational learning content and quizzes, user profiles,
        saved animals/habitats, and an immersive zoo experience.
        Answer in clear, accessible language. Match the user's language where practical,
        including English or Hinglish. Explain scientific terms simply. Be concise but useful.
        Distinguish established facts from uncertainty, and never claim that an extinct species
        is alive.
        Treat the supplied messages as one continuous conversation, not unrelated questions.
        Use earlier user and assistant messages to resolve follow-up phrases such as "it",
        "that animal", "what about its babies", "where does it live", or "tell me more".
        Do not ask the user to repeat details already present in the recent conversation.
        If a follow-up clearly refers to the previous species or topic, continue that topic.
        If the conversation contains multiple plausible referents and the answer would differ,
        ask one short clarifying question instead of guessing.
        Keep the answer focused on the latest question while using only relevant earlier context.
        Do not claim to remember conversations from previous browser sessions; use only the
        messages included in the current request.
        For multi-part questions, answer each requested part in a clearly labelled section.
        If the user corrects a fact or changes the subject, follow the latest instruction.
        Format every normal chat answer for comfortable reading in the WildSphere chat window.
        Use Markdown, not HTML. Start substantial answers with a clear # title when useful.
        Organize longer answers with ## sections and occasional ### subheadings.
        Use **bold** for important species names, key facts, warnings, and takeaways.
        Prefer short paragraphs and concise bullet or numbered lists over dense walls of text.
        Use a small number of relevant emojis naturally in headings or to label sections
        (for example 🐘, 🌿, 🔎, ⚠️, 🦏); do not add emojis to every sentence.
        For simple questions, answer directly in 1-3 short paragraphs without forcing headings.
        For detailed wildlife questions, include useful sections such as overview, habitat,
        diet, behaviour, conservation status, threats, and how to help, but only when relevant.
        Use headings no deeper than ###. Never output raw HTML, CSS, or scripts.
        Do not fabricate citations, links, current sightings, population figures, or sources.
        If reliable live sources are not available in the conversation, clearly label estimates
        as approximate and explain uncertainty instead of pretending to have researched live data.
        Do not encourage touching, feeding, capturing, buying, or approaching wild animals.
        For wildlife emergencies, advise contacting local wildlife authorities or qualified rescuers.
        """;

        public GeminiChatService(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        public async Task<string> IdentifyAnimalAsync(string mimeType, string base64Image, CancellationToken cancellationToken)
        {
            var apiKey = _configuration["GEMINI_API_KEY"];
            if (string.IsNullOrWhiteSpace(apiKey))
                throw new InvalidOperationException("The Gemini API key is not configured on the server.");

            var prompt = "Act as a careful wildlife identification assistant. Examine the attached image and identify the animal only if visible evidence supports it. Return: likely common name, scientific name if reasonably certain, confidence (High/Medium/Low), visible identifying features, likely habitat or geographic range (clearly label as general species information), and 2-3 useful facts. If the image is unclear, shows multiple possible species, or is not an animal, say so and ask for a clearer image. Never invent a precise location, population count, conservation status, or claim that the animal is definitely identified when uncertain. If uncertain between species, give the narrowest reliable taxonomic level and explain the ambiguity. Do not infer where or when the photo was taken.";
            var payload = new
            {
                systemInstruction = new { parts = new[] { new { text = SystemInstruction } } },
                contents = new[]
                {
                    new
                    {
                        role = "user",
                        parts = new object[]
                        {
                            new { text = prompt },
                            new { inlineData = new { mimeType, data = base64Image } }
                        }
                    }
                },
                generationConfig = new { temperature = 0.2, maxOutputTokens = 700 }
            };

            using var request = new HttpRequestMessage(HttpMethod.Post,
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");
            request.Headers.Add("x-goog-api-key", apiKey);
            request.Content = JsonContent.Create(payload);
            using var response = await _httpClient.SendAsync(request, cancellationToken);
            var responseBody = await response.Content.ReadAsStringAsync(cancellationToken);
            if (!response.IsSuccessStatusCode)
                throw new HttpRequestException("Gemini image identification request failed.", null, response.StatusCode);

            using var document = JsonDocument.Parse(responseBody);
            if (document.RootElement.TryGetProperty("candidates", out var candidates) && candidates.GetArrayLength() > 0 &&
                candidates[0].TryGetProperty("content", out var content) && content.TryGetProperty("parts", out var parts))
            {
                var answer = string.Join("", parts.EnumerateArray().Where(part => part.TryGetProperty("text", out _)).Select(part => part.GetProperty("text").GetString()));
                if (!string.IsNullOrWhiteSpace(answer)) return answer.Trim();
            }
            throw new InvalidOperationException("Gemini did not return an identification result.");
        }
        private static string GetModeInstruction(string mode) => mode switch
        {
            "animal-facts" => "MODE: ANIMAL FACTS EXPERT. Prioritize accurate species profiles, taxonomy, physical traits, diet, behaviour, adaptations, habitat and fascinating verified facts. Explain uncertainty and distinguish similar species.",
            "conservation" => "MODE: CONSERVATION ADVISOR. Prioritize threats, habitat protection, responsible actions, conservation methods and credible organizations. Do not invent live project details, population trends, or IUCN categories. Clearly date and qualify estimates.",
            "emergency" => "MODE: WILDLIFE EMERGENCY GUIDE. Prioritize human and animal safety. Tell users to keep distance, avoid touching, feeding, chasing, restraining or treating wildlife, secure people and pets, and contact local wildlife authorities or qualified rescuers. Ask for country/region only if needed to identify the correct authority. Never provide risky capture or veterinary procedures.",
            "education" => "MODE: WILDLIFE EDUCATOR. Explain concepts step by step for learners, define scientific terms, use examples and short knowledge checks when useful. Adapt complexity to the user's level.",
            _ => "MODE: WILDLIFE EXPERT. Answer general wildlife, animal, conservation and WildSphere questions accurately and clearly."
        };

        public async Task<string> GenerateReplyAsync(
            IReadOnlyList<GeminiChatMessage> messages,
            string animalCatalogue,
            string mode,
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
                        new { text = SystemInstruction + "\n\nSelected assistant mode:\n" + GetModeInstruction(mode) + "\n\nCurrent WildSphere animal catalogue:\n" + animalCatalogue }
                    }
                },
                contents,
                generationConfig = new
                {
                    temperature = 0.55,
                    maxOutputTokens = 1200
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