using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Quizzes;

public sealed class DailyChallengeCompletion
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonRepresentation(BsonType.ObjectId)]
    public string UserId { get; set; } = "";

    [BsonRepresentation(BsonType.ObjectId)]
    public string QuestionId { get; set; } = "";

    public string ChallengeDateUtc { get; set; } = "";
    public int SelectedAnswerIndex { get; set; }
    public bool IsCorrect { get; set; }
    public int XpAwarded { get; set; }
    public DateTime CompletedAt { get; set; } = DateTime.UtcNow;
}