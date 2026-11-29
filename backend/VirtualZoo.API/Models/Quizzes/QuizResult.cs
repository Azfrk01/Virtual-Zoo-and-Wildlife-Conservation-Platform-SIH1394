using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Quizzes
{
    public class QuizResult
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public string UserId { get; set; } = "";

        public string QuizCategory { get; set; } = "";

        public int TotalQuestions { get; set; }

        public int CorrectAnswers { get; set; }

        public double ScorePercentage { get; set; }

        public DateTime CompletedAt { get; set; } = DateTime.UtcNow;
    }
}