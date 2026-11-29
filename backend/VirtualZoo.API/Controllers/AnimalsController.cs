using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using MongoDB.Bson;
using System.Text.RegularExpressions;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;

namespace VirtualZoo.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnimalsController : ControllerBase
    {
        private readonly MongoDbContext _context;

        public AnimalsController(MongoDbContext context)
        {
            _context = context;
        }

        // GET: api/animals
        // GET: api/animals?category=Mammal
        // GET: api/animals?habitat=Forest
        // GET: api/animals?region=Africa
        // GET: api/animals?status=Endangered
        // GET: api/animals?search=lion
        // GET: api/animals?page=1&pageSize=10
        [HttpGet]
        public async Task<IActionResult> GetAnimals(
            [FromQuery] string? category,
            [FromQuery] string? habitat,
            [FromQuery] string? region,
            [FromQuery] string? status,
            [FromQuery] string? search,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20,
            [FromQuery] string sortBy = "name")
        {
            FilterDefinition<Animal> filter =
                Builders<Animal>.Filter.Empty;

            if (!string.IsNullOrWhiteSpace(category))
            {
                filter &= Builders<Animal>.Filter.Regex(
                    a => a.Category,
                    new BsonRegularExpression(category, "i"));
            }

            if (!string.IsNullOrWhiteSpace(habitat))
            {
                filter &= Builders<Animal>.Filter.Regex(
                    a => a.Habitat,
                    new BsonRegularExpression(habitat, "i"));
            }

            if (!string.IsNullOrWhiteSpace(region))
            {
                filter &= Builders<Animal>.Filter.Regex(
                    a => a.Region,
                    new BsonRegularExpression(region, "i"));
            }

            if (!string.IsNullOrWhiteSpace(status))
            {
                filter &= Builders<Animal>.Filter.Regex(
                    a => a.ConservationStatus,
                    new BsonRegularExpression(status, "i"));
            }

            if (!string.IsNullOrWhiteSpace(search))
            {
                string pattern = Regex.Escape(search);

                FilterDefinition<Animal> searchFilter =
                    Builders<Animal>.Filter.Regex(
                        a => a.Name,
                        new BsonRegularExpression(pattern, "i"));

                searchFilter |= Builders<Animal>.Filter.Regex(
                    a => a.ScientificName,
                    new BsonRegularExpression(pattern, "i"));

                searchFilter |= Builders<Animal>.Filter.Regex(
                    a => a.Category,
                    new BsonRegularExpression(pattern, "i"));

                searchFilter |= Builders<Animal>.Filter.Regex(
                    a => a.Habitat,
                    new BsonRegularExpression(pattern, "i"));

                filter &= searchFilter;
            }

            page = Math.Max(page, 1);
            pageSize = Math.Clamp(pageSize, 1, 100);

            SortDefinition<Animal> sort = sortBy.ToLower() switch
            {
                "name" => Builders<Animal>.Sort.Ascending(a => a.Name),
                "name_desc" => Builders<Animal>.Sort.Descending(a => a.Name),
                "status" => Builders<Animal>.Sort.Ascending(a => a.ConservationStatus),
                "newest" => Builders<Animal>.Sort.Descending(a => a.CreatedAt),
                _ => Builders<Animal>.Sort.Ascending(a => a.Name)
            };

            long totalCount = await _context.Animals.CountDocumentsAsync(filter);

            List<Animal> animals = await _context.Animals
                .Find(filter)
                .Sort(sort)
                .Skip((page - 1) * pageSize)
                .Limit(pageSize)
                .ToListAsync();

            return Ok(new
            {
                success = true,
                totalCount,
                page,
                pageSize,
                totalPages = (int)Math.Ceiling((double)totalCount / pageSize),
                data = animals
            });
        }

        // GET: api/animals/featured
        [HttpGet("featured")]
        public async Task<IActionResult> GetFeaturedAnimals()
        {
            List<Animal> animals = await _context.Animals
                .Find(a => a.IsFeatured && !a.IsExtinct)
                .ToListAsync();

            return Ok(new
            {
                success = true,
                count = animals.Count,
                data = animals
            });
        }

        // GET: api/animals/extinct
        [HttpGet("extinct")]
        public async Task<IActionResult> GetExtinctAnimals()
        {
            List<Animal> animals = await _context.Animals
                .Find(a => a.IsExtinct)
                .ToListAsync();

            return Ok(new
            {
                success = true,
                count = animals.Count,
                data = animals
            });
        }

        // GET: api/animals/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAnimalById(string id)
        {
            if (!ObjectId.TryParse(id, out _))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Invalid animal ID."
                });
            }

            Animal? animal = await _context.Animals
                .Find(a => a.Id == id)
                .FirstOrDefaultAsync();

            if (animal == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Animal not found."
                });
            }

            return Ok(new
            {
                success = true,
                data = animal
            });
        }
    }
}