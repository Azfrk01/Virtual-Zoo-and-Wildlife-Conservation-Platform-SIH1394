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

        _logger.LogInformation(
            "WildSphere database indexes verified for animal search, user lookup, and quiz history.");
    }
}
