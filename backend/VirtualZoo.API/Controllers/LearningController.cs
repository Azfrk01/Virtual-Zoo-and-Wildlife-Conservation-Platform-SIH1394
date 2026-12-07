using System.Text.RegularExpressions;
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
    public LearningController(MongoDbContext db) => _db = db;

    [HttpGet("videos")]
    public async Task<IActionResult> GetVideos()
    {
        var videos = await _db.EducationalVideos.Find(v => v.IsActive)
            .SortByDescending(v => v.IsFeatured).ToListAsync();
        return Ok(new { success = true, count = videos.Count, data = videos });
    }

    [HttpGet("videos/{id}")]
    public async Task<IActionResult> GetVideo(string id)
    {
        if (!ObjectId.TryParse(id, out _)) return BadRequest();
        var video = await _db.EducationalVideos.Find(v => v.Id == id && v.IsActive).FirstOrDefaultAsync();
        return video == null ? NotFound() : Ok(new { success = true, data = video });
    }

    // Legacy practice endpoint. It never awards XP or creates a result.
    [HttpGet("questions")]
    public async Task<IActionResult> GetQuestions([FromQuery] string? category, [FromQuery] string? difficulty, [FromQuery] int count = 10)
    {
        count = Math.Clamp(count, 1, 50);
        var filter = Builders<QuizQuestion>.Filter.Eq(q => q.IsActive, true);
        if (!string.IsNullOrWhiteSpace(category))
            filter &= Builders<QuizQuestion>.Filter.Regex(q => q.Category, new BsonRegularExpression(Regex.Escape(category), "i"));
        if (!string.IsNullOrWhiteSpace(difficulty))
            filter &= Builders<QuizQuestion>.Filter.Regex(q => q.Difficulty, new BsonRegularExpression(Regex.Escape(difficulty), "i"));
        var questions = await _db.QuizQuestions.Find(filter).Limit(count).ToListAsync();
        return Ok(new { success = true, count = questions.Count, data = questions.Select(SafeQuestion) });
    }

    // Legacy answer-check endpoint remains for practice only; it grants no XP.
    [HttpPost("answer")]
    public async Task<IActionResult> CheckAnswer([FromBody] AnswerRequest request)
    {
        if (!ObjectId.TryParse(request.QuestionId, out _) || request.SelectedAnswerIndex < 0) return BadRequest();
        var question = await _db.QuizQuestions.Find(q => q.Id == request.QuestionId && q.IsActive).FirstOrDefaultAsync();
        if (question == null) return NotFound();
        var correct = request.SelectedAnswerIndex == question.CorrectAnswerIndex;
        return Ok(new { success = true, correct, correctAnswerIndex = question.CorrectAnswerIndex, explanation = question.Explanation });
    }

    [Authorize]
    [HttpPost("attempts")]
    public async Task<IActionResult> StartAttempt([FromBody] StartQuizRequest request)
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        var count = Math.Clamp(request.Count, 1, 20);
        var filter = Builders<QuizQuestion>.Filter.Eq(q => q.IsActive, true);
        if (!string.IsNullOrWhiteSpace(request.Category))
            filter &= Builders<QuizQuestion>.Filter.Regex(q => q.Category, new BsonRegularExpression(Regex.Escape(request.Category), "i"));
        var questions = await _db.QuizQuestions.Aggregate()
            .Match(filter).Sample(count).ToListAsync();
        if (questions.Count == 0) return Conflict(new { success = false, message = "No quiz questions are available for this category." });

        var attempt = new QuizAttempt {
            UserId = userId, QuizCategory = string.IsNullOrWhiteSpace(request.Category) ? "Wildlife" : request.Category.Trim(),
            QuestionIds = questions.Select(q => q.Id!).ToArray(), CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddHours(2)
        };
        await _db.QuizAttempts.InsertOneAsync(attempt);
        return Ok(new { success = true, attemptId = attempt.Id, expiresAt = attempt.ExpiresAt,
            count = questions.Count, data = questions.Select(SafeQuestion) });
    }

    [Authorize]
    [HttpPost("attempts/{attemptId}/answer")]
    public async Task<IActionResult> SubmitAttemptAnswer(string attemptId, [FromBody] AttemptAnswerRequest request)
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        if (!ObjectId.TryParse(attemptId, out _) || !ObjectId.TryParse(request.QuestionId, out _) || request.SelectedAnswerIndex < 0)
            return BadRequest(new { message = "Invalid attempt or answer." });

        var attempt = await _db.QuizAttempts.Find(a => a.Id == attemptId && a.UserId == userId).FirstOrDefaultAsync();
        if (attempt == null) return NotFound();
        if (attempt.IsCompleted || attempt.ExpiresAt <= DateTime.UtcNow) return Conflict(new { message = "This quiz attempt is closed." });
        if (!attempt.QuestionIds.Contains(request.QuestionId)) return BadRequest(new { message = "Question does not belong to this attempt." });
        if (attempt.Answers.Any(a => a.QuestionId == request.QuestionId)) return Conflict(new { message = "This question has already been answered." });

        var question = await _db.QuizQuestions.Find(q => q.Id == request.QuestionId && q.IsActive).FirstOrDefaultAsync();
        if (question == null) return Conflict(new { message = "Question is no longer available." });
        if (request.SelectedAnswerIndex >= question.Options.Length) return BadRequest(new { message = "Selected option is out of range." });

        var correct = request.SelectedAnswerIndex == question.CorrectAnswerIndex;
        var answer = new QuizAttemptAnswer { QuestionId = request.QuestionId, SelectedAnswerIndex = request.SelectedAnswerIndex, IsCorrect = correct };
        var update = Builders<QuizAttempt>.Update.Push(a => a.Answers, answer);
        var updated = await _db.QuizAttempts.FindOneAndUpdateAsync(
            a => a.Id == attemptId && a.UserId == userId && !a.IsCompleted &&
                 a.ExpiresAt > DateTime.UtcNow && !a.Answers.Any(x => x.QuestionId == request.QuestionId),
            update, new FindOneAndUpdateOptions<QuizAttempt> { ReturnDocument = ReturnDocument.After });
        if (updated == null) return Conflict(new { message = "Answer could not be recorded. Refresh your quiz state." });

        return Ok(new { success = true, correct, correctAnswerIndex = question.CorrectAnswerIndex,
            explanation = question.Explanation, answeredCount = updated.Answers.Count, totalQuestions = updated.QuestionIds.Length });
    }

    [Authorize]
    [HttpPost("attempts/{attemptId}/complete")]
    public async Task<IActionResult> CompleteAttempt(string attemptId)
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        if (!ObjectId.TryParse(attemptId, out _)) return BadRequest();
        var attempt = await _db.QuizAttempts.Find(a => a.Id == attemptId && a.UserId == userId).FirstOrDefaultAsync();
        if (attempt == null) return NotFound();
        if (attempt.IsCompleted)
            return Ok(new { success = true, alreadyCompleted = true, correctAnswers = attempt.CorrectAnswers,
                totalQuestions = attempt.QuestionIds.Length, xpAwarded = attempt.XpAwarded, progress = await GetProgressForUser(userId) });
        if (attempt.ExpiresAt <= DateTime.UtcNow) return Conflict(new { message = "This quiz attempt has expired." });
        if (attempt.Answers.Count != attempt.QuestionIds.Length) return Conflict(new { message = "Answer every question before completing the quiz." });

        var correct = attempt.Answers.Count(a => a.IsCorrect);
        var total = attempt.QuestionIds.Length;
        var xp = Math.Max(5, correct * 10 + (correct == total ? 20 : 0));
        var now = DateTime.UtcNow;
        var completed = await _db.QuizAttempts.FindOneAndUpdateAsync(
            a => a.Id == attemptId && a.UserId == userId && !a.IsCompleted && a.ExpiresAt > now,
            Builders<QuizAttempt>.Update.Set(a => a.IsCompleted, true).Set(a => a.CompletedAt, now)
                .Set(a => a.CorrectAnswers, correct).Set(a => a.XpAwarded, xp),
            new FindOneAndUpdateOptions<QuizAttempt> { ReturnDocument = ReturnDocument.After });
        if (completed == null) return Conflict(new { message = "This quiz attempt was completed in another request." });

        var result = new QuizResult { UserId = userId, QuizCategory = attempt.QuizCategory,
            TotalQuestions = total, CorrectAnswers = correct, ScorePercentage = Math.Round((double)correct / total * 100, 2), CompletedAt = now };
        await _db.QuizResults.InsertOneAsync(result);
        var progress = await AwardProgress(userId, correct, total, xp, now);
        return Ok(new { success = true, correctAnswers = correct, totalQuestions = total,
            scorePercentage = result.ScorePercentage, xpAwarded = xp, progress });
    }

    [Authorize]
    [HttpGet("progress")]
    public async Task<IActionResult> MyProgress()
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        return Ok(new { success = true, data = await GetProgressForUser(userId) });
    }

    [HttpGet("leaderboard")]
    public async Task<IActionResult> Leaderboard([FromQuery] int limit = 10)
    {
        limit = Math.Clamp(limit, 1, 50);
        var profiles = await _db.GamificationProfiles.Find(p => p.TotalXp > 0)
            .SortByDescending(p => p.TotalXp).ThenByDescending(p => p.QuizzesCompleted).Limit(limit).ToListAsync();

        // Include the signed-in learner's profile if a transient leaderboard query missed it.
        // This keeps the public ranking endpoint consistent with the progress shown on Profile.
        var currentUserId = CurrentUserId();
        if (currentUserId != null && profiles.All(p => p.UserId != currentUserId))
        {
            var ownProfile = await _db.GamificationProfiles.Find(p => p.UserId == currentUserId).FirstOrDefaultAsync();
            if (ownProfile != null && ownProfile.TotalXp > 0)
                profiles.Add(ownProfile);
        }

        profiles = profiles.OrderByDescending(p => p.TotalXp)
            .ThenByDescending(p => p.QuizzesCompleted).Take(limit).ToList();
        var ids = profiles.Select(p => p.UserId).ToList();
        var users = await _db.Users.Find(u => ids.Contains(u.Id!)).Project(u => new { u.Id, u.FullName }).ToListAsync();
        var names = users.ToDictionary(u => u.Id!, u => u.FullName);
        return Ok(new { success = true, data = profiles.Select((p, i) => new {
            rank = i + 1, displayName = names.TryGetValue(p.UserId, out var name) ? name : "Wildlife Explorer",
            totalXp = p.TotalXp, level = p.Level, quizzesCompleted = p.QuizzesCompleted, currentStreak = p.CurrentStreak
        }) });
    }

    [Authorize]
    [HttpGet("daily-challenge")]
    public async Task<IActionResult> DailyChallenge()
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        var today = DateTime.UtcNow.ToString("yyyy-MM-dd");
        var questions = await _db.QuizQuestions.Find(q => q.IsActive).SortBy(q => q.Id).ToListAsync();
        if (questions.Count == 0) return Ok(new { success = true, date = today, completed = false, challenge = (object?)null });
        var selected = questions[DateTime.UtcNow.DayOfYear % questions.Count];
        var completion = await _db.DailyChallengeCompletions.Find(x => x.UserId == userId && x.ChallengeDateUtc == today).FirstOrDefaultAsync();
        return Ok(new { success = true, date = today, completed = completion != null,
            result = completion == null ? null : new { completion.IsCorrect, completion.XpAwarded },
            challenge = new { id = selected.Id, question = SafeQuestion(selected), rewardXp = 25 } });
    }

    [Authorize]
    [HttpPost("daily-challenge/complete")]
    public async Task<IActionResult> CompleteDailyChallenge([FromBody] DailyChallengeAnswerRequest request)
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        if (!ObjectId.TryParse(request.QuestionId, out _) || request.SelectedAnswerIndex < 0) return BadRequest();
        var now = DateTime.UtcNow;
        var today = now.ToString("yyyy-MM-dd");
        var yesterday = now.AddDays(-1).ToString("yyyy-MM-dd");
        var questions = await _db.QuizQuestions.Find(q => q.IsActive).SortBy(q => q.Id).ToListAsync();
        if (questions.Count == 0) return Conflict(new { message = "No daily challenge is available." });
        var selected = questions[now.DayOfYear % questions.Count];
        if (selected.Id != request.QuestionId) return Conflict(new { message = "This is not today's challenge question." });
        if (request.SelectedAnswerIndex >= selected.Options.Length) return BadRequest(new { message = "Selected option is out of range." });

        var correct = request.SelectedAnswerIndex == selected.CorrectAnswerIndex;
        var xp = correct ? 25 : 5;
        var completion = new DailyChallengeCompletion {
            UserId = userId, QuestionId = selected.Id!, ChallengeDateUtc = today,
            SelectedAnswerIndex = request.SelectedAnswerIndex, IsCorrect = correct,
            XpAwarded = xp, CompletedAt = now
        };
        try { await _db.DailyChallengeCompletions.InsertOneAsync(completion); }
        catch (MongoWriteException ex) when (ex.WriteError?.Category == ServerErrorCategory.DuplicateKey)
        { return Conflict(new { message = "You have already completed today's challenge." }); }

        var profileFilter = Builders<GamificationProfile>.Filter.Eq(x => x.UserId, userId);
        var profile = await _db.GamificationProfiles.Find(profileFilter).FirstOrDefaultAsync();
        var streak = profile == null ? 1 :
            profile.LastActivityDateUtc == today ? profile.CurrentStreak :
            profile.LastActivityDateUtc == yesterday ? profile.CurrentStreak + 1 : 1;
        var challengesCompleted = (profile?.DailyChallengesCompleted ?? 0) + 1;
        var achievements = profile?.Achievements ?? [];
        if (challengesCompleted >= 1 && !achievements.Contains("daily-challenger"))
            achievements.Add("daily-challenger");
        if (challengesCompleted >= 7 && !achievements.Contains("week-of-challenges"))
            achievements.Add("week-of-challenges");
        if (streak >= 3 && !achievements.Contains("three-day-streak"))
            achievements.Add("three-day-streak");
        if (streak >= 7 && !achievements.Contains("week-of-wildlife"))
            achievements.Add("week-of-wildlife");
        var newXp = (profile?.TotalXp ?? 0) + xp;
        var update = Builders<GamificationProfile>.Update
            .Inc(x => x.TotalXp, xp)
            .Set(x => x.Level, newXp / 100 + 1)
            .Set(x => x.DailyChallengesCompleted, challengesCompleted)
            .Set(x => x.CurrentStreak, streak)
            .Set(x => x.LongestStreak, Math.Max(profile?.LongestStreak ?? 0, streak))
            .Set(x => x.LastActivityDateUtc, today)
            .Set(x => x.Achievements, achievements)
            .Set(x => x.UpdatedAt, now);
        await _db.GamificationProfiles.UpdateOneAsync(profileFilter, update, new UpdateOptions { IsUpsert = true });

        return Ok(new {
            success = true, correct, correctAnswerIndex = selected.CorrectAnswerIndex,
            explanation = selected.Explanation, xpAwarded = xp,
            progress = await GetProgressForUser(userId)
        });
    }
    // Legacy route is intentionally disabled: client-submitted scores cannot earn progress.
    [Authorize]
    [HttpPost("results")]
    public IActionResult SaveResult([FromBody] QuizResultRequest request) =>
        Conflict(new { success = false, message = "Client-submitted scores are no longer accepted. Complete a server-managed quiz attempt instead." });

    [Authorize]
    [HttpGet("results/my")]
    public async Task<IActionResult> MyResults()
    {
        var userId = CurrentUserId();
        if (userId == null) return Unauthorized();
        var results = await _db.QuizResults.Find(r => r.UserId == userId)
            .SortByDescending(r => r.CompletedAt).ToListAsync();
        return Ok(new { success = true, count = results.Count, data = results });
    }

    private string? CurrentUserId()
    {
        var id = User.FindFirst("userId")?.Value;
        return ObjectId.TryParse(id, out _) ? id : null;
    }

    private static object SafeQuestion(QuizQuestion q) => new {
        id = q.Id ?? "", question = q.Question, category = q.Category,
        difficulty = q.Difficulty, options = q.Options, relatedAnimal = q.RelatedAnimal
    };

    private async Task<object> GetProgressForUser(string userId)
    {
        var p = await _db.GamificationProfiles.Find(x => x.UserId == userId).FirstOrDefaultAsync();
        return p ?? new GamificationProfile { UserId = userId };
    }

    private async Task<object> AwardProgress(string userId, int correct, int total, int xp, DateTime now)
    {
        var filter = Builders<GamificationProfile>.Filter.Eq(p => p.UserId, userId);
        var p = await _db.GamificationProfiles.Find(filter).FirstOrDefaultAsync();
        var today = now.ToString("yyyy-MM-dd");
        var yesterday = now.AddDays(-1).ToString("yyyy-MM-dd");
        var streak = p == null ? 1 : p.LastActivityDateUtc == today ? p.CurrentStreak :
            p.LastActivityDateUtc == yesterday ? p.CurrentStreak + 1 : 1;
        var achievements = p?.Achievements ?? [];
        void Add(string key) { if (!achievements.Contains(key)) achievements.Add(key); }
        var completed = (p?.QuizzesCompleted ?? 0) + 1;
        if (completed >= 1) Add("first-quiz");
        if (completed >= 5) Add("quiz-explorer");
        if (completed >= 10) Add("dedicated-naturalist");
        if (correct == total) Add("perfect-score");
        if (streak >= 3) Add("three-day-streak");
        if (streak >= 7) Add("week-of-wildlife");
        var update = Builders<GamificationProfile>.Update
            .Inc(x => x.TotalXp, xp).Set(x => x.Level, ((p?.TotalXp ?? 0) + xp) / 100 + 1)
            .Set(x => x.QuizzesCompleted, completed).Set(x => x.PerfectQuizzes, (p?.PerfectQuizzes ?? 0) + (correct == total ? 1 : 0))
            .Set(x => x.CurrentStreak, streak).Set(x => x.LongestStreak, Math.Max(p?.LongestStreak ?? 0, streak))
            .Set(x => x.LastActivityDateUtc, today).Set(x => x.Achievements, achievements).Set(x => x.UpdatedAt, now);
        await _db.GamificationProfiles.UpdateOneAsync(filter, update, new UpdateOptions { IsUpsert = true });
        return await GetProgressForUser(userId);
    }
}

public sealed class AnswerRequest { public string QuestionId { get; set; } = ""; public int SelectedAnswerIndex { get; set; } }
public sealed class QuizResultRequest { public string QuizCategory { get; set; } = "General"; public int TotalQuestions { get; set; } public int CorrectAnswers { get; set; } }
public sealed class StartQuizRequest { public string Category { get; set; } = "Wildlife"; public int Count { get; set; } = 20; }
public sealed class AttemptAnswerRequest { public string QuestionId { get; set; } = ""; public int SelectedAnswerIndex { get; set; } }

public sealed class DailyChallengeAnswerRequest { public string QuestionId { get; set; } = ""; public int SelectedAnswerIndex { get; set; } }
