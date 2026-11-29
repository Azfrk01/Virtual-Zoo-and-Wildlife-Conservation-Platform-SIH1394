using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Quizzes
{
    public class QuizQuestion
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Question { get; set; } = "";

        public string Category { get; set; } = "";

        public string Difficulty { get; set; } = "Easy";

        public string[] Options { get; set; } = [];

        public int CorrectAnswerIndex { get; set; }

        public string Explanation { get; set; } = "";

        public string RelatedAnimal { get; set; } = "";

        public bool IsActive { get; set; } = true;
    }
}