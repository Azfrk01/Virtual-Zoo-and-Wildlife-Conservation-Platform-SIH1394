using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using MongoDB.Driver;
using MongoDB.Bson;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Models.Users;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin")]
public class AdminController : ControllerBase
{
    private readonly MongoDbContext _db;

    public AdminController(MongoDbContext db)
    {
        _db = db;
    }


    // GET: api/admin/users
    [HttpGet("users")]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _db.Users.Find(_ => true)
            .SortByDescending(u => u.CreatedAt)
            .ToListAsync();

        var safeUsers = users.Select(u => new
        {
            id = u.Id,
            fullName = u.FullName,
            email = u.Email,
            role = u.Role,
            isActive = u.IsActive,
            createdAt = u.CreatedAt
        }).ToList();

        return Ok(new
        {
            success = true,
            count = safeUsers.Count,
            adminCount = safeUsers.Count(u => u.role == "Admin"),
            userCount = safeUsers.Count(u => u.role == "User"),
            data = safeUsers
        });
    }

    // PUT: api/admin/users/{id}/role
    [HttpPut("users/{id}/role")]
    public async Task<IActionResult> UpdateUserRole(
        string id,
        [FromBody] UpdateUserRoleRequest request)
    {
        if (!ObjectId.TryParse(id, out _))
            return BadRequest(new { success = false, message = "Invalid user ID." });

        if (request.Role != "Admin" && request.Role != "User")
            return BadRequest(new { success = false, message = "Role must be Admin or User." });

        var existing = await _db.Users.Find(u => u.Id == id).FirstOrDefaultAsync();

        if (existing == null)
            return NotFound(new { success = false, message = "User not found." });

        var currentId = User.FindFirst("userId")?.Value;

        if (existing.Id == currentId && request.Role != "Admin")
            return BadRequest(new { success = false, message = "You cannot remove your own Admin role." });

        if (existing.Role == "Admin" && request.Role == "User")
        {
            var adminCount = await _db.Users.CountDocumentsAsync(u => u.Role == "Admin");
            if (adminCount <= 1)
                return BadRequest(new { success = false, message = "Cannot remove the last Admin." });
        }

        await _db.Users.UpdateOneAsync(
            u => u.Id == id,
            Builders<User>.Update
                .Set(x => x.Role, request.Role)
                .Set(x => x.UpdatedAt, DateTime.UtcNow)
        );

        return Ok(new
        {
            success = true,
            message = $"User role updated to {request.Role}."
        });
    }

    // PUT: api/admin/users/{id}/status
    [HttpPut("users/{id}/status")]
    public async Task<IActionResult> UpdateUserStatus(
        string id,
        [FromBody] UpdateUserStatusRequest request)
    {
        if (!ObjectId.TryParse(id, out _))
            return BadRequest(new { success = false, message = "Invalid user ID." });

        var existing = await _db.Users.Find(u => u.Id == id).FirstOrDefaultAsync();

        if (existing == null)
            return NotFound(new { success = false, message = "User not found." });

        var currentId = User.FindFirst("userId")?.Value;

        if (existing.Id == currentId && !request.IsActive)
            return BadRequest(new { success = false, message = "You cannot deactivate your own account." });

        if (existing.Role == "Admin" && !request.IsActive)
        {
            var activeAdmins = await _db.Users.CountDocumentsAsync(
                u => u.Role == "Admin" && u.IsActive);

            if (activeAdmins <= 1)
                return BadRequest(new { success = false, message = "Cannot deactivate the last active Admin." });
        }

        await _db.Users.UpdateOneAsync(
            u => u.Id == id,
            Builders<User>.Update
                .Set(u => u.IsActive, request.IsActive)
                .Set(u => u.UpdatedAt, DateTime.UtcNow)
        );

        return Ok(new
        {
            success = true,
            message = request.IsActive ? "User activated." : "User deactivated."
        });
    }

    // GET: api/admin/animals
    [HttpGet("animals")]
    public async Task<IActionResult> GetAnimals()
    {
        var animals = await _db.Animals.Find(_ => true).ToListAsync();

        return Ok(new
        {
            success = true,
            count = animals.Count,
            data = animals
        });
    }

    // POST: api/admin/animals
    [HttpPost("animals")]
    public async Task<IActionResult> CreateAnimal(
        [FromBody] AnimalRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
            return BadRequest(new { success = false, message = "Animal name is required." });

        var animal = new Animal
        {
            Name = request.Name.Trim(),
            ScientificName = request.ScientificName,
            Category = request.Category,
            Habitat = request.Habitat,
            Region = request.Region,
            Diet = request.Diet,
            ConservationStatus = request.ConservationStatus,
            ImageUrl = request.ImageUrl,
            Description = request.Description,
            Lifespan = request.Lifespan,
            Size = request.Size,
            Weight = request.Weight,
            GeographicRange = request.GeographicRange,
            Behavior = request.Behavior,
            Reproduction = request.Reproduction,
            Adaptations = request.Adaptations,
            InterestingFacts = request.InterestingFacts ?? [],
            Threats = request.Threats ?? [],
            ConservationActions = request.ConservationActions ?? [],
            IsExtinct = request.IsExtinct,
            IsFeatured = request.IsFeatured,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _db.Animals.InsertOneAsync(animal);

        return Created(
            $"/api/animals/{animal.Id}",
            new
            {
                success = true,
                message = "Animal created successfully.",
                data = animal
            }
        );
    }

    // PUT: api/admin/animals/{id}
    [HttpPut("animals/{id}")]
    public async Task<IActionResult> UpdateAnimal(
        string id,
        [FromBody] AnimalRequest request)
    {
        if (!ObjectId.TryParse(id, out _))
            return BadRequest();

        var existing = await _db.Animals
            .Find(a => a.Id == id)
            .FirstOrDefaultAsync();

        if (existing == null)
            return NotFound();

        var update = Builders<Animal>.Update
            .Set(a => a.Name, request.Name)
            .Set(a => a.ScientificName, request.ScientificName)
            .Set(a => a.Category, request.Category)
            .Set(a => a.Habitat, request.Habitat)
            .Set(a => a.Region, request.Region)
            .Set(a => a.Diet, request.Diet)
            .Set(a => a.ConservationStatus, request.ConservationStatus)
            .Set(a => a.ImageUrl, request.ImageUrl)
            .Set(a => a.Description, request.Description)
            .Set(a => a.Lifespan, request.Lifespan)
            .Set(a => a.Size, request.Size)
            .Set(a => a.Weight, request.Weight)
            .Set(a => a.GeographicRange, request.GeographicRange)
            .Set(a => a.Behavior, request.Behavior)
            .Set(a => a.Reproduction, request.Reproduction)
            .Set(a => a.Adaptations, request.Adaptations)
            .Set(a => a.InterestingFacts, request.InterestingFacts ?? [])
            .Set(a => a.Threats, request.Threats ?? [])
            .Set(a => a.ConservationActions, request.ConservationActions ?? [])
            .Set(a => a.IsExtinct, request.IsExtinct)
            .Set(a => a.IsFeatured, request.IsFeatured)
            .Set(a => a.UpdatedAt, DateTime.UtcNow);

        await _db.Animals.UpdateOneAsync(
            a => a.Id == id,
            update
        );

        var updated = await _db.Animals
            .Find(a => a.Id == id)
            .FirstOrDefaultAsync();

        return Ok(new
        {
            success = true,
            message = "Animal updated successfully.",
            data = updated
        });
    }

    // DELETE: api/admin/animals/{id}
    [HttpDelete("animals/{id}")]
    public async Task<IActionResult> DeleteAnimal(string id)
    {
        if (!ObjectId.TryParse(id, out _))
            return BadRequest();

        var result = await _db.Animals.DeleteOneAsync(
            a => a.Id == id
        );

        if (result.DeletedCount == 0)
            return NotFound();

        // Also remove favorites pointing to the deleted animal.
        await _db.Favorites.DeleteManyAsync(
            f => f.AnimalId == id
        );

        return Ok(new
        {
            success = true,
            message = "Animal deleted successfully."
        });
    }
}

public class AnimalRequest
{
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
    public string[]? InterestingFacts { get; set; }
    public string[]? Threats { get; set; }
    public string[]? ConservationActions { get; set; }
    public bool IsExtinct { get; set; }
    public bool IsFeatured { get; set; }
}

public class UpdateUserRoleRequest
{
    public string Role { get; set; } = "User";
}

public class UpdateUserStatusRequest
{
    public bool IsActive { get; set; }
}
