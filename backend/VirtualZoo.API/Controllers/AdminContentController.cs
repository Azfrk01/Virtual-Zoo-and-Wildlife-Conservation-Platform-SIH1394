using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Bson;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Models.Habitats;
using VirtualZoo.API.Models.Quizzes;
using VirtualZoo.API.Models.Analytics;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin")]
public sealed class AdminContentController : ControllerBase
{
    private readonly MongoDbContext _db;
    private readonly ILogger<AdminContentController> _logger;

    public AdminContentController(MongoDbContext db, ILogger<AdminContentController> logger)
    {
        _db = db;
        _logger = logger;
    }

    [HttpGet("overview")]
    public async Task<IActionResult> Overview(CancellationToken ct)
    {
        try
        {
            var animals = await _db.Animals.CountDocumentsAsync(FilterDefinition<Animal>.Empty, cancellationToken: ct);
            var habitats = await _db.Habitats.CountDocumentsAsync(FilterDefinition<Habitat>.Empty, cancellationToken: ct);
            var users = await _db.Users.CountDocumentsAsync(FilterDefinition<VirtualZoo.API.Models.Users.User>.Empty, cancellationToken: ct);
            var activeUsers = await _db.Users.CountDocumentsAsync(x => x.IsActive, cancellationToken: ct);
            var admins = await _db.Users.CountDocumentsAsync(x => x.Role == "Admin", cancellationToken: ct);
            var questions = await _db.QuizQuestions.CountDocumentsAsync(x => x.IsActive, cancellationToken: ct);
            var quizResults = await _db.QuizResults.CountDocumentsAsync(FilterDefinition<QuizResult>.Empty, cancellationToken: ct);
            return Ok(new { success = true, data = new { animals, habitats, users, activeUsers, admins, activeQuizQuestions = questions, completedQuizzes = quizResults } });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Admin overview query failed.");
            return StatusCode(503, new { success = false, message = "Dashboard statistics are temporarily unavailable." });
        }
    }

    [HttpGet("health")]
    public async Task<IActionResult> Health(CancellationToken ct)
    {
        try
        {
            var started = System.Diagnostics.Stopwatch.StartNew();
            await _db.Animals.CountDocumentsAsync(FilterDefinition<Animal>.Empty, new CountOptions { Limit = 1 }, ct);
            started.Stop();
            return Ok(new { success = true, status = "healthy", database = "reachable", databaseCheckMs = started.ElapsedMilliseconds, checkedAtUtc = DateTime.UtcNow });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Admin database health check failed.");
            return StatusCode(503, new { success = false, status = "degraded", database = "unavailable", checkedAtUtc = DateTime.UtcNow });
        }
    }

    [HttpGet("habitats")]
    public async Task<IActionResult> GetHabitats(CancellationToken ct)
    {
        var data = await _db.Habitats.Find(FilterDefinition<Habitat>.Empty).SortBy(x => x.Name).ToListAsync(ct);
        return Ok(new { success = true, count = data.Count, data });
    }

    [HttpPost("habitats")]
    public async Task<IActionResult> CreateHabitat([FromBody] HabitatAdminRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
            return BadRequest(new { success = false, message = "Habitat name is required." });
        var name = request.Name.Trim();
        if (await _db.Habitats.Find(x => x.Name == name).AnyAsync(ct))
            return Conflict(new { success = false, message = "A habitat with this name already exists." });
        var now = DateTime.UtcNow;
        var habitat = new Habitat {
            Name = name, Type = request.Type.Trim(), Location = request.Location.Trim(),
            Climate = request.Climate.Trim(), Description = request.Description.Trim(),
            ImageUrl = request.ImageUrl.Trim(), Animals = Clean(request.Animals),
            Threats = Clean(request.Threats), ConservationActions = Clean(request.ConservationActions),
            CreatedAt = now, UpdatedAt = now
        };
        await _db.Habitats.InsertOneAsync(habitat, cancellationToken: ct);
        return Created($"/api/habitats/{habitat.Id}", new { success = true, data = habitat });
    }

    [HttpPut("habitats/{id}")]
    public async Task<IActionResult> UpdateHabitat(string id, [FromBody] HabitatAdminRequest request, CancellationToken ct)
    {
        if (!ObjectId.TryParse(id, out _)) return BadRequest(new { message = "Invalid habitat ID." });
        if (string.IsNullOrWhiteSpace(request.Name)) return BadRequest(new { message = "Habitat name is required." });
        var current = await _db.Habitats.Find(x => x.Id == id).FirstOrDefaultAsync(ct);
        if (current == null) return NotFound(new { message = "Habitat not found." });
        var name = request.Name.Trim();
        if (await _db.Habitats.Find(x => x.Id != id && x.Name == name).AnyAsync(ct))
            return Conflict(new { message = "Another habitat already uses this name." });

        var update = Builders<Habitat>.Update
            .Set(x => x.Name, name).Set(x => x.Type, request.Type.Trim())
            .Set(x => x.Location, request.Location.Trim()).Set(x => x.Climate, request.Climate.Trim())
            .Set(x => x.Description, request.Description.Trim()).Set(x => x.ImageUrl, request.ImageUrl.Trim())
            .Set(x => x.Animals, Clean(request.Animals)).Set(x => x.Threats, Clean(request.Threats))
            .Set(x => x.ConservationActions, Clean(request.ConservationActions)).Set(x => x.UpdatedAt, DateTime.UtcNow);
        await _db.Habitats.UpdateOneAsync(x => x.Id == id, update, cancellationToken: ct);

        // Keep animal habitat references aligned when an administrator renames a habitat.
        if (!string.Equals(current.Name, name, StringComparison.Ordinal))
            await _db.Animals.UpdateManyAsync(x => x.Habitat == current.Name,
                Builders<Animal>.Update.Set(x => x.Habitat, name).Set(x => x.UpdatedAt, DateTime.UtcNow),
                cancellationToken: ct);
        var saved = await _db.Habitats.Find(x => x.Id == id).FirstOrDefaultAsync(ct);
        return Ok(new { success = true, data = saved });
    }

    [HttpDelete("habitats/{id}")]
    public async Task<IActionResult> DeleteHabitat(string id, CancellationToken ct)
    {
        if (!ObjectId.TryParse(id, out _)) return BadRequest(new { message = "Invalid habitat ID." });
        var habitat = await _db.Habitats.Find(x => x.Id == id).FirstOrDefaultAsync(ct);
        if (habitat == null) return NotFound();
        var linkedAnimals = await _db.Animals.CountDocumentsAsync(x => x.Habitat == habitat.Name, cancellationToken: ct);
        if (linkedAnimals > 0)
            return Conflict(new { success = false, message = $"This habitat is linked to {linkedAnimals} animal record(s). Reassign those animals before deleting it." });
        await _db.Habitats.DeleteOneAsync(x => x.Id == id, ct);
        return Ok(new { success = true, message = "Habitat deleted." });
    }

    [HttpGet("quiz-questions")]
    public async Task<IActionResult> GetQuizQuestions(CancellationToken ct)
    {
        var data = await _db.QuizQuestions.Find(FilterDefinition<QuizQuestion>.Empty)
            .SortBy(x => x.Category).ThenBy(x => x.Question).ToListAsync(ct);
        return Ok(new { success = true, count = data.Count, data });
    }

    [HttpPost("quiz-questions")]
    public async Task<IActionResult> CreateQuizQuestion([FromBody] QuizQuestionAdminRequest request, CancellationToken ct)
    {
        var validation = ValidateQuestion(request);
        if (validation != null) return BadRequest(new { success = false, message = validation });
        var question = ToQuestion(request);
        await _db.QuizQuestions.InsertOneAsync(question, cancellationToken: ct);
        return Created($"/api/learning/questions/{question.Id}", new { success = true, data = question });
    }

    [HttpPut("quiz-questions/{id}")]
    public async Task<IActionResult> UpdateQuizQuestion(string id, [FromBody] QuizQuestionAdminRequest request, CancellationToken ct)
    {
        if (!ObjectId.TryParse(id, out _)) return BadRequest(new { message = "Invalid question ID." });
        var validation = ValidateQuestion(request);
        if (validation != null) return BadRequest(new { message = validation });
        var existing = await _db.QuizQuestions.Find(x => x.Id == id).FirstOrDefaultAsync(ct);
        if (existing == null) return NotFound();
        var replacement = ToQuestion(request);
        var update = Builders<QuizQuestion>.Update
            .Set(x => x.Question, replacement.Question).Set(x => x.Category, replacement.Category)
            .Set(x => x.Difficulty, replacement.Difficulty).Set(x => x.Options, replacement.Options)
            .Set(x => x.CorrectAnswerIndex, replacement.CorrectAnswerIndex)
            .Set(x => x.Explanation, replacement.Explanation).Set(x => x.RelatedAnimal, replacement.RelatedAnimal)
            .Set(x => x.IsActive, replacement.IsActive);
        await _db.QuizQuestions.UpdateOneAsync(x => x.Id == id, update, cancellationToken: ct);
        return Ok(new { success = true, message = "Quiz question updated." });
    }

    // Questions are deactivated instead of physically deleted so existing quiz attempts and results remain auditable.
    [HttpDelete("quiz-questions/{id}")]
    public async Task<IActionResult> DeactivateQuizQuestion(string id, CancellationToken ct)
    {
        if (!ObjectId.TryParse(id, out _)) return BadRequest(new { message = "Invalid question ID." });
        var result = await _db.QuizQuestions.UpdateOneAsync(x => x.Id == id,
            Builders<QuizQuestion>.Update.Set(x => x.IsActive, false), cancellationToken: ct);
        if (result.MatchedCount == 0) return NotFound();
        return Ok(new { success = true, message = "Quiz question deactivated. Historical attempts are preserved." });
    }

    [HttpGet("quiz-analytics")]
    public async Task<IActionResult> QuizAnalytics(CancellationToken ct)
    {
        var results = await _db.QuizResults.Find(FilterDefinition<QuizResult>.Empty).ToListAsync(ct);
        var byCategory = results.GroupBy(x => x.QuizCategory)
            .Select(g => new { category = g.Key, attempts = g.Count(), averageScore = Math.Round(g.Average(x => x.ScorePercentage), 1) })
            .OrderByDescending(x => x.attempts).ToList();
        return Ok(new { success = true, totalCompleted = results.Count,
            averageScore = results.Count == 0 ? 0 : Math.Round(results.Average(x => x.ScorePercentage), 1),
            categoryBreakdown = byCategory });
    }

    [HttpGet("chatbot-analytics")]
    public async Task<IActionResult> ChatbotAnalytics(CancellationToken ct)
    {
        var since = DateTime.UtcNow.AddDays(-30);
        var events = await _db.ChatbotUsageEvents.Find(x => x.CreatedAtUtc >= since).ToListAsync(ct);
        var byFeature = events.GroupBy(x => x.Feature)
            .Select(g => new { feature = g.Key, requests = g.Count(), averageDurationMs = Math.Round(g.Average(x => (double)x.DurationMs)) })
            .OrderByDescending(x => x.requests).ToList();
        var byMode = events.Where(x => x.Feature == "chat").GroupBy(x => x.Mode)
            .Select(g => new { mode = g.Key, requests = g.Count() })
            .OrderByDescending(x => x.requests).ToList();
        return Ok(new { success = true, periodDays = 30, totalRequests = events.Count,
            averageDurationMs = events.Count == 0 ? 0 : Math.Round(events.Average(x => (double)x.DurationMs)),
            byFeature, byMode });
    }

    private static string[] Clean(string[]? values) => (values ?? [])
        .Select(x => x?.Trim() ?? "").Where(x => x.Length > 0).Distinct(StringComparer.OrdinalIgnoreCase).ToArray();

    private static string? ValidateQuestion(QuizQuestionAdminRequest r)
    {
        if (string.IsNullOrWhiteSpace(r.Question)) return "Question text is required.";
        if (r.Options == null || r.Options.Length < 2 || r.Options.Length > 6 || r.Options.Any(string.IsNullOrWhiteSpace))
            return "Provide between 2 and 6 non-empty options.";
        if (r.CorrectAnswerIndex < 0 || r.CorrectAnswerIndex >= r.Options.Length)
            return "Correct answer must match one of the supplied options.";
        if (string.IsNullOrWhiteSpace(r.Category)) return "Question category is required.";
        if (r.Difficulty is not ("Easy" or "Medium" or "Hard")) return "Difficulty must be Easy, Medium or Hard.";
        return null;
    }

    private static QuizQuestion ToQuestion(QuizQuestionAdminRequest r) => new() {
        Question = r.Question.Trim(), Category = r.Category.Trim(), Difficulty = r.Difficulty,
        Options = r.Options.Select(x => x.Trim()).ToArray(), CorrectAnswerIndex = r.CorrectAnswerIndex,
        Explanation = r.Explanation?.Trim() ?? "", RelatedAnimal = r.RelatedAnimal?.Trim() ?? "", IsActive = r.IsActive
    };
}

public sealed class HabitatAdminRequest
{
    public string Name { get; set; } = "";
    public string Type { get; set; } = "";
    public string Location { get; set; } = "";
    public string Climate { get; set; } = "";
    public string Description { get; set; } = "";
    public string ImageUrl { get; set; } = "";
    public string[]? Animals { get; set; }
    public string[]? Threats { get; set; }
    public string[]? ConservationActions { get; set; }
}

public sealed class QuizQuestionAdminRequest
{
    public string Question { get; set; } = "";
    public string Category { get; set; } = "Wildlife";
    public string Difficulty { get; set; } = "Easy";
    public string[] Options { get; set; } = [];
    public int CorrectAnswerIndex { get; set; }
    public string? Explanation { get; set; }
    public string? RelatedAnimal { get; set; }
    public bool IsActive { get; set; } = true;
}
