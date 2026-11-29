using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Animals
{
    public class Animal
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Name { get; set; } = "";

        public string ScientificName { get; set; } = "";

        public string Category { get; set; } = "";

        public string Habitat { get; set; } = "";

        public string Region { get; set; } = "";

        public string Diet { get; set; } = "";

        public string ConservationStatus { get; set; } = "";

        public string ImageUrl { get; set; } = "";

        public string Description { get; set; } = "";
        public string Lifespan { get; set; } = "";
        public string Size { get; set; } = "";
        public string Weight { get; set; } = "";
        public string GeographicRange { get; set; } = "";
        public string Behavior { get; set; } = "";
        public string Reproduction { get; set; } = "";
        public string Adaptations { get; set; } = "";

        public string[] InterestingFacts { get; set; } = [];

        public string[] Threats { get; set; } = [];

        public string[] ConservationActions { get; set; } = [];

        public bool IsExtinct { get; set; } = false;

        public bool IsFeatured { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}