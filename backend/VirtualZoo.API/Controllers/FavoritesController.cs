using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using MongoDB.Bson;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Users;
using VirtualZoo.API.Models.Animals;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Authorize]
[Route("api/favorites")]
public class FavoritesController : ControllerBase
{
    private readonly MongoDbContext _db;

    public FavoritesController(MongoDbContext db)
    {
        _db = db;
    }

    private bool TryGetUserId(out string userId)
    {
        userId = User.FindFirst("userId")?.Value ?? "";
        return ObjectId.TryParse(userId, out _);
    }

    // GET: api/favorites
    [HttpGet]
    public async Task<IActionResult> GetFavorites()
    {
        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var favorites = await _db.Favorites
            .Find(f => f.UserId == userId)
            .ToListAsync();

        var animalIds = favorites.Select(f => f.AnimalId).ToList();

        var animals = await _db.Animals
            .Find(a => a.Id != null && animalIds.Contains(a.Id))
            .ToListAsync();

        return Ok(new
        {
            success = true,
            count = animals.Count,
            data = animals
        });
    }

    // POST: api/favorites/{animalId}
    [HttpPost("{animalId}")]
    public async Task<IActionResult> AddFavorite(string animalId)
    {
        if (!ObjectId.TryParse(animalId, out _))
            return BadRequest(new { success = false, message = "Invalid animal ID." });

        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var animal = await _db.Animals
            .Find(a => a.Id == animalId)
            .FirstOrDefaultAsync();

        if (animal == null)
            return NotFound(new { success = false, message = "Animal not found." });

        var existing = await _db.Favorites
            .Find(f => f.UserId == userId && f.AnimalId == animalId)
            .FirstOrDefaultAsync();

        if (existing != null)
        {
            return Ok(new
            {
                success = true,
                message = "Animal is already in favorites."
            });
        }

        var favorite = new Favorite
        {
            UserId = userId,
            AnimalId = animalId,
            CreatedAt = DateTime.UtcNow
        };

        await _db.Favorites.InsertOneAsync(favorite);

        return Ok(new
        {
            success = true,
            message = "Added to favorites."
        });
    }

    // DELETE: api/favorites/{animalId}
    [HttpDelete("{animalId}")]
    public async Task<IActionResult> RemoveFavorite(string animalId)
    {
        if (!ObjectId.TryParse(animalId, out _))
            return BadRequest();

        if (!TryGetUserId(out var userId))
            return Unauthorized();

        var result = await _db.Favorites.DeleteOneAsync(
            f => f.UserId == userId && f.AnimalId == animalId
        );

        return Ok(new
        {
            success = true,
            removed = result.DeletedCount > 0,
            message = result.DeletedCount > 0
                ? "Favorite removed."
                : "Favorite was not found."
        });
    }
}