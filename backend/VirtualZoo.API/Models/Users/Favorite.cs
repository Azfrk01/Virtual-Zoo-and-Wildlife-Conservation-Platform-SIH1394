using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Users
{
    public class Favorite
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonRepresentation(BsonType.ObjectId)]
        public string UserId { get; set; } = "";

        [BsonRepresentation(BsonType.ObjectId)]
        public string AnimalId { get; set; } = "";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}