using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Users;
using VirtualZoo.API.Services.Auth;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly MongoDbContext _db;
    private readonly JwtService _jwt;

    public AuthController(MongoDbContext db, JwtService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    [HttpPost("register")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> Register(
        [FromBody] RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.FullName) ||
            string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new
            {
                success = false,
                message = "Name, email and password are required."
            });
        }

        if (request.Password.Length < 8)
        {
            return BadRequest(new
            {
                success = false,
                message = "Password must contain at least 8 characters."
            });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        var existing = await _db.Users.Find(
            u => u.Email.ToLower() == email
        ).FirstOrDefaultAsync();

        if (existing != null)
        {
            return Conflict(new
            {
                success = false,
                message = "Email is already registered."
            });
        }

        var user = new User
        {
            FullName = request.FullName.Trim(),
            Email = email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            Role = "User",
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _db.Users.InsertOneAsync(user);

        return Ok(new
        {
            success = true,
            message = "Registration successful.",
            token = _jwt.GenerateToken(user),
            user = SafeUser(user)
        });
    }

    [HttpPost("login")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new
            {
                success = false,
                message = "Email and password are required."
            });
        }

        var email = request.Email.Trim().ToLowerInvariant();

        var user = await _db.Users.Find(
            u => u.Email.ToLower() == email
        ).FirstOrDefaultAsync();

        if (user == null ||
            !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new
            {
                success = false,
                message = "Invalid email or password."
            });
        }

        if (!user.IsActive)
        {
            return Unauthorized(new
            {
                success = false,
                message = "This account has been disabled."
            });
        }

        return Ok(new
        {
            success = true,
            message = "Login successful.",
            token = _jwt.GenerateToken(user),
            user = SafeUser(user)
        });
    }

    [HttpGet("me")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public async Task<IActionResult> Me()
    {
        var userId = User.FindFirst("userId")?.Value;

        if (!MongoDB.Bson.ObjectId.TryParse(userId, out _))
            return Unauthorized();

        var user = await _db.Users.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)
            return NotFound();

        return Ok(new
        {
            success = true,
            user = SafeUser(user)
        });
    }


    [HttpPut("profile")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileRequest request)
    {
        var userId = User.FindFirst("userId")?.Value;

        if (string.IsNullOrWhiteSpace(request.FullName))
            return BadRequest(new { success = false, message = "Name is required." });

        var user = await _db.Users.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)
            return NotFound(new { success = false, message = "User not found." });

        user.FullName = request.FullName.Trim();
        user.UpdatedAt = DateTime.UtcNow;

        await _db.Users.ReplaceOneAsync(u => u.Id == userId, user);

        return Ok(new {
            success = true,
            message = "Name updated successfully.",
            user = SafeUser(user)
        });
    }

    [HttpPut("change-password")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request)
    {
        var userId = User.FindFirst("userId")?.Value;

        var user = await _db.Users.Find(u => u.Id == userId).FirstOrDefaultAsync();

        if (user == null)
            return NotFound(new { success = false, message = "User not found." });

        if (!BCrypt.Net.BCrypt.Verify(request.CurrentPassword, user.PasswordHash))
            return BadRequest(new { success = false, message = "Current password is incorrect." });

        if (string.IsNullOrWhiteSpace(request.NewPassword) || request.NewPassword.Length < 8)
            return BadRequest(new { success = false, message = "New password must contain at least 8 characters." });

        if (request.CurrentPassword == request.NewPassword)
            return BadRequest(new { success = false, message = "New password must be different from the current password." });

        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
        user.UpdatedAt = DateTime.UtcNow;

        await _db.Users.ReplaceOneAsync(u => u.Id == userId, user);

        return Ok(new { success = true, message = "Password changed successfully. Please log in again." });
    }

    private static object SafeUser(User user)
    {
        return new
        {
            id = user.Id ?? "",
            fullName = user.FullName,
            email = user.Email,
            role = user.Role,
            profileImageUrl = user.ProfileImageUrl,
            createdAt = user.CreatedAt
        };
    }
}

public class RegisterRequest
{
    public string FullName { get; set; } = "";
    public string Email { get; set; } = "";
    public string Password { get; set; } = "";
}

public class LoginRequest
{
    public string Email { get; set; } = "";
    public string Password { get; set; } = "";
}

public class UpdateProfileRequest
{
    public string FullName { get; set; } = "";
}

public class ChangePasswordRequest
{
    public string CurrentPassword { get; set; } = "";
    public string NewPassword { get; set; } = "";
}
