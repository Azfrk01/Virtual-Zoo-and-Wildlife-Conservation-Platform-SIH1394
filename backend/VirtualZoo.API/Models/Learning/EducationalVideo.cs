using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Learning
{
    public class EducationalVideo
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Title { get; set; } = "";

        public string Description { get; set; } = "";

        public string Category { get; set; } = "";

        public string VideoUrl { get; set; } = "";

        public string ThumbnailUrl { get; set; } = "";

        public string Duration { get; set; } = "";

        public string Source { get; set; } = "";

        public bool IsFeatured { get; set; } = false;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}