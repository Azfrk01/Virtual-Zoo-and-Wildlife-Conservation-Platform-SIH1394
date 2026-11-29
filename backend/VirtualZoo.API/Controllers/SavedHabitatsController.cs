using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Bson;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Habitats;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Authorize]
[Route("api/saved-habitats")]
public class SavedHabitatsController : ControllerBase
{
    private readonly MongoDbContext _db;

    public SavedHabitatsController(MongoDbContext db)
    {
        _db = db;
    }

    private bool TryGetUserId(out string userId)
    {
        userId = User.FindFirst("userId")?.Value ?? "";
        return ObjectId.TryParse(userId, out _);
    }

    [HttpGet]
    public async Task<IActionResult> GetSavedHabitats()
    {
        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var items = await _db.SavedHabitats
            .Find(x => x.UserId == userId)
            .SortByDescending(x => x.CreatedAt)
            .ToListAsync();

        return Ok(new { success = true, count = items.Count, data = items });
    }

    [HttpPost]
    public async Task<IActionResult> SaveHabitat([FromBody] SaveHabitatRequest request)
    {
        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var name = request.HabitatName?.Trim() ?? "";

        if (string.IsNullOrWhiteSpace(name))
            return BadRequest(new { success = false, message = "Habitat name is required." });

        var existing = await _db.SavedHabitats
            .Find(x => x.UserId == userId && x.HabitatName == name)
            .FirstOrDefaultAsync();

        if (existing != null)
            return Ok(new { success = true, message = "Habitat already saved." });

        await _db.SavedHabitats.InsertOneAsync(new SavedHabitat
        {
            UserId = userId,
            HabitatName = name
        });

        return Ok(new { success = true, message = "Habitat saved." });
    }

    [HttpDelete("{habitatName}")]
    public async Task<IActionResult> RemoveHabitat(string habitatName)
    {
        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var name = Uri.UnescapeDataString(habitatName).Trim();

        var result = await _db.SavedHabitats.DeleteOneAsync(
            x => x.UserId == userId && x.HabitatName == name
        );

        return Ok(new
        {
            success = true,
            removed = result.DeletedCount > 0,
            message = result.DeletedCount > 0
                ? "Habitat removed."
                : "Habitat was not saved."
        });
    }
}

public class SaveHabitatRequest
{
    public string HabitatName { get; set; } = "";
}
