using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace VirtualZoo.API.Models.Analytics;

public sealed class ChatbotUsageEvent
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }
    public string Feature { get; set; } = "chat";
    public string Mode { get; set; } = "expert";
    public bool Succeeded { get; set; } = true;
    public long DurationMs { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
