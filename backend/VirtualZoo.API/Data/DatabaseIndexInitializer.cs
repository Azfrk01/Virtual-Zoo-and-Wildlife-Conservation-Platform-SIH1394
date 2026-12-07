using MongoDB.Driver;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Models.Quizzes;
using VirtualZoo.API.Models.Users;

namespace VirtualZoo.API.Data;

/// <summary>
/// Creates non-destructive indexes used by common WildSphere queries.
/// Existing collections and documents are preserved.
/// </summary>
public sealed class DatabaseIndexInitializer
{
    private readonly MongoDbContext _db;
    private readonly ILogger<DatabaseIndexInitializer> _logger;

    public DatabaseIndexInitializer(
        MongoDbContext db,
        ILogger<DatabaseIndexInitializer> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task EnsureIndexesAsync(CancellationToken cancellationToken = default)
    {
        var animalIndexes = new[]
        {
            new CreateIndexModel<Animal>(
                Builders<Animal>.IndexKeys.Ascending(a => a.Name),
                new CreateIndexOptions { Name = "idx_animals_name" }),
            new CreateIndexModel<Animal>(
                Builders<Animal>.IndexKeys.Ascending(a => a.ScientificName),
                new CreateIndexOptions { Name = "idx_animals_scientific_name" }),
            new CreateIndexModel<Animal>(
                Builders<Animal>.IndexKeys
                    .Ascending(a => a.ConservationStatus)
                    .Ascending(a => a.IsExtinct),
                new CreateIndexOptions { Name = "idx_animals_status_extinct" }),
            new CreateIndexModel<Animal>(
                Builders<Animal>.IndexKeys
                    .Ascending(a => a.Category)
                    .Ascending(a => a.Habitat)
                    .Ascending(a => a.Region),
                new CreateIndexOptions { Name = "idx_animals_category_habitat_region" })
        };

        var userIndexes = new[]
        {
            new CreateIndexModel<User>(
                Builders<User>.IndexKeys.Ascending(u => u.Email),
                new CreateIndexOptions { Name = "idx_users_email" }),
            new CreateIndexModel<User>(
                Builders<User>.IndexKeys
                    .Ascending(u => u.Role)
                    .Ascending(u => u.IsActive),
                new CreateIndexOptions { Name = "idx_users_role_active" })
        };

        var quizIndexes = new[]
        {
            new CreateIndexModel<QuizResult>(
                Builders<QuizResult>.IndexKeys
                    .Ascending(r => r.UserId)
                    .Descending(r => r.CompletedAt),
                new CreateIndexOptions { Name = "idx_quiz_results_user_completed" })
        };

        await _db.Animals.Indexes.CreateManyAsync(animalIndexes, cancellationToken);
        await _db.Users.Indexes.CreateManyAsync(userIndexes, cancellationToken);
        await _db.QuizResults.Indexes.CreateManyAsync(quizIndexes, cancellationToken);

        var progressIndexes = new[]
        {
            new CreateIndexModel<GamificationProfile>(
                Builders<GamificationProfile>.IndexKeys.Ascending(p => p.UserId),
                new CreateIndexOptions { Name = "idx_gamification_user_unique", Unique = true }),
            new CreateIndexModel<GamificationProfile>(
                Builders<GamificationProfile>.IndexKeys.Descending(p => p.TotalXp),
                new CreateIndexOptions { Name = "idx_gamification_total_xp" })
        };

        var attemptIndexes = new[]
        {
            new CreateIndexModel<QuizAttempt>(
                Builders<QuizAttempt>.IndexKeys.Ascending(a => a.UserId).Ascending(a => a.IsCompleted),
                new CreateIndexOptions { Name = "idx_quiz_attempt_user_completed" }),
            new CreateIndexModel<QuizAttempt>(
                Builders<QuizAttempt>.IndexKeys.Ascending(a => a.ExpiresAt),
                new CreateIndexOptions { Name = "idx_quiz_attempt_expiry", ExpireAfter = TimeSpan.FromDays(2) })
        };

        await _db.GamificationProfiles.Indexes.CreateManyAsync(progressIndexes, cancellationToken);
        await _db.QuizAttempts.Indexes.CreateManyAsync(attemptIndexes, cancellationToken);
        var dailyChallengeIndexes = new[]
        {
            new CreateIndexModel<DailyChallengeCompletion>(Builders<DailyChallengeCompletion>.IndexKeys.Ascending(x => x.UserId).Ascending(x => x.ChallengeDateUtc), new CreateIndexOptions { Name = "idx_daily_challenge_user_date", Unique = true })
        };
        await _db.DailyChallengeCompletions.Indexes.CreateManyAsync(dailyChallengeIndexes, cancellationToken);

        _logger.LogInformation(
            "WildSphere database indexes verified for animal search, user lookup, and quiz history.");
    }
}
