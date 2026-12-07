using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Quizzes;

public sealed class QuizAttempt
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    [BsonRepresentation(BsonType.ObjectId)]
    public string? UserId { get; set; }

    public string QuizCategory { get; set; } = "Wildlife";
    public string[] QuestionIds { get; set; } = [];
    public List<QuizAttemptAnswer> Answers { get; set; } = [];
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime ExpiresAt { get; set; } = DateTime.UtcNow.AddHours(2);
    public bool IsCompleted { get; set; }
    public DateTime? CompletedAt { get; set; }
    public int? CorrectAnswers { get; set; }
    public int XpAwarded { get; set; }
}

public sealed class QuizAttemptAnswer
{
    [BsonRepresentation(BsonType.ObjectId)]
    public string QuestionId { get; set; } = "";
    public int SelectedAnswerIndex { get; set; }
    public bool IsCorrect { get; set; }
    public DateTime AnsweredAt { get; set; } = DateTime.UtcNow;
}
