using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using MongoDB.Driver;
using MongoDB.Bson;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Quizzes;
using VirtualZoo.API.Models.Learning;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Route("api/learning")]
public class LearningController : ControllerBase
{
    private readonly MongoDbContext _db;

    public LearningController(MongoDbContext db)
    {
        _db = db;
    }

    // GET: api/learning/videos
    [HttpGet("videos")]
    public async Task<IActionResult> GetVideos()
    {
        var videos = await _db.EducationalVideos
            .Find(v => v.IsActive)
            .SortByDescending(v => v.IsFeatured)
            .ToListAsync();

        return Ok(new
        {
            success = true,
            count = videos.Count,
            data = videos
        });
    }

    // GET: api/learning/videos/{id}
    [HttpGet("videos/{id}")]
    public async Task<IActionResult> GetVideo(string id)
    {
        if (!ObjectId.TryParse(id, out _))
            return BadRequest();

        var video = await _db.EducationalVideos
            .Find(v => v.Id == id && v.IsActive)
            .FirstOrDefaultAsync();

        if (video == null)
            return NotFound();

        return Ok(new { success = true, data = video });
    }

    // GET: api/learning/questions
    // Correct answers are deliberately not returned.
    [HttpGet("questions")]
    public async Task<IActionResult> GetQuestions(
        [FromQuery] string? category,
        [FromQuery] string? difficulty,
        [FromQuery] int count = 10)
    {
        count = Math.Clamp(count, 1, 50);

        var filter = Builders<QuizQuestion>.Filter.Eq(q => q.IsActive, true);

        if (!string.IsNullOrWhiteSpace(category))
        {
            filter &= Builders<QuizQuestion>.Filter.Regex(
                q => q.Category,
                new MongoDB.Bson.BsonRegularExpression(category, "i")
            );
        }

        if (!string.IsNullOrWhiteSpace(difficulty))
        {
            filter &= Builders<QuizQuestion>.Filter.Regex(
                q => q.Difficulty,
                new MongoDB.Bson.BsonRegularExpression(difficulty, "i")
            );
        }

        var questions = await _db.QuizQuestions
            .Find(filter)
            .Limit(count)
            .ToListAsync();

        var safeQuestions = questions.Select(q => new
        {
            id = q.Id ?? "",
            question = q.Question,
            category = q.Category,
            difficulty = q.Difficulty,
            options = q.Options,
            relatedAnimal = q.RelatedAnimal
        });

        return Ok(new
        {
            success = true,
            count = questions.Count,
            data = safeQuestions
        });
    }

    // POST: api/learning/answer
    [HttpPost("answer")]
    public async Task<IActionResult> CheckAnswer(
        [FromBody] AnswerRequest request)
    {
        if (!ObjectId.TryParse(request.QuestionId, out _))
            return BadRequest();

        var question = await _db.QuizQuestions
            .Find(q => q.Id == request.QuestionId && q.IsActive)
            .FirstOrDefaultAsync();

        if (question == null)
            return NotFound();

        var correct = request.SelectedAnswerIndex ==
                      question.CorrectAnswerIndex;

        return Ok(new
        {
            success = true,
            correct,
            correctAnswerIndex = question.CorrectAnswerIndex,
            explanation = question.Explanation
        });
    }

    // POST: api/learning/results
    [Authorize]
    [HttpPost("results")]
    public async Task<IActionResult> SaveResult(
        [FromBody] QuizResultRequest request)
    {
        var userIdString = User.FindFirst("userId")?.Value;

        if (!ObjectId.TryParse(userIdString, out _))
            return Unauthorized();

        var userId = userIdString!;

        if (request.TotalQuestions <= 0 ||
            request.CorrectAnswers < 0 ||
            request.CorrectAnswers > request.TotalQuestions)
        {
            return BadRequest(new
            {
                success = false,
                message = "Invalid quiz result."
            });
        }

        var result = new QuizResult
        {
            UserId = userId,
            QuizCategory = request.QuizCategory,
            TotalQuestions = request.TotalQuestions,
            CorrectAnswers = request.CorrectAnswers,
            ScorePercentage = Math.Round(
                (double)request.CorrectAnswers /
                request.TotalQuestions * 100, 2),
            CompletedAt = DateTime.UtcNow
        };

        await _db.QuizResults.InsertOneAsync(result);

        return Ok(new
        {
            success = true,
            message = "Quiz result saved.",
            data = result
        });
    }

    // GET: api/learning/results/my
    [Authorize]
    [HttpGet("results/my")]
    public async Task<IActionResult> MyResults()
    {
        var userIdString = User.FindFirst("userId")?.Value;

        if (!ObjectId.TryParse(userIdString, out _))
            return Unauthorized();

        var userId = userIdString!;

        var results = await _db.QuizResults
            .Find(r => r.UserId == userId)
            .SortByDescending(r => r.CompletedAt)
            .ToListAsync();

        return Ok(new
        {
            success = true,
            count = results.Count,
            data = results
        });
    }
}

public class AnswerRequest
{
    public string QuestionId { get; set; } = "";
    public int SelectedAnswerIndex { get; set; }
}

public class QuizResultRequest
{
    public string QuizCategory { get; set; } = "General";
    public int TotalQuestions { get; set; }
    public int CorrectAnswers { get; set; }
}