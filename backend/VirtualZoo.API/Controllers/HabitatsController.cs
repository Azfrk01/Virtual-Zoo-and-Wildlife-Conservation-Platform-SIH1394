using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Habitats;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Route("api/habitats")]
public class HabitatsController : ControllerBase
{
    private readonly MongoDbContext _db;

    public HabitatsController(MongoDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetHabitats()
    {
        var habitats = await _db.Habitats
            .Find(_ => true)
            .SortBy(h => h.Name)
            .ToListAsync();

        return Ok(new
        {
            success = true,
            count = habitats.Count,
            data = habitats
        });
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetHabitat(string id)
    {
        if (!MongoDB.Bson.ObjectId.TryParse(id, out _))
            return BadRequest(new { success = false, message = "Invalid habitat ID." });

        var habitat = await _db.Habitats
            .Find(h => h.Id == id)
            .FirstOrDefaultAsync();

        if (habitat == null)
            return NotFound(new { success = false, message = "Habitat not found." });

        return Ok(new { success = true, data = habitat });
    }

    [HttpGet("{id}/animals")]
    public async Task<IActionResult> GetHabitatAnimals(string id)
    {
        if (!MongoDB.Bson.ObjectId.TryParse(id, out _))
            return BadRequest(new { success = false, message = "Invalid habitat ID." });

        var habitat = await _db.Habitats
            .Find(h => h.Id == id)
            .FirstOrDefaultAsync();

        if (habitat == null)
            return NotFound();

        var animals = await _db.Animals
            .Find(a => a.Habitat == habitat.Name)
            .ToListAsync();

        return Ok(new
        {
            success = true,
            habitat = habitat.Name,
            count = animals.Count,
            data = animals
        });
    }
}