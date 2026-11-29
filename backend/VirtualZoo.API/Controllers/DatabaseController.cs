using Microsoft.AspNetCore.Mvc;
using VirtualZoo.API.Services;

namespace VirtualZoo.API.Controllers
{
    [ApiController]
    [Route("api/database")]
    public class DatabaseController : ControllerBase
    {
        private readonly MongoDbService _mongoDbService;

        public DatabaseController(
            MongoDbService mongoDbService)
        {
            _mongoDbService = mongoDbService;
        }

        [HttpGet("status")]
        public async Task<IActionResult> GetDatabaseStatus()
        {
            var isConnected =
                await _mongoDbService.CheckConnectionAsync();

            if (isConnected)
            {
                return Ok(new
                {
                    success = true,
                    message = "MongoDB connected successfully!",
                    database = "WildSphereDB"
                });
            }

            return StatusCode(503, new
            {
                success = false,
                message = "MongoDB connection failed."
            });
        }
    }
}