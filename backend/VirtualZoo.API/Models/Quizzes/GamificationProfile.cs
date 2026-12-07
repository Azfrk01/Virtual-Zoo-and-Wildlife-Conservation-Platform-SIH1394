using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Quizzes;

public sealed class GamificationProfile
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonRepresentation(BsonType.ObjectId)]
    public string UserId { get; set; } = "";

    public int TotalXp { get; set; }
    public int Level { get; set; } = 1;
    public int QuizzesCompleted { get; set; }
    public int DailyChallengesCompleted { get; set; }
    public int PerfectQuizzes { get; set; }
    public int CurrentStreak { get; set; }
    public int LongestStreak { get; set; }
    public string? LastActivityDateUtc { get; set; }
    public List<string> Achievements { get; set; } = [];
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
