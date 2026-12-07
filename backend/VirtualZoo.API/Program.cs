using System.Security.Claims;
using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Bson;
using MongoDB.Driver;
using VirtualZoo.API.Services;
using VirtualZoo.API.Data;
using VirtualZoo.API.Configuration;
using VirtualZoo.API.Services.Auth;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<MongoDBSettings>(
    builder.Configuration.GetSection("MongoDB")
);

builder.Services.AddSingleton<MongoDbContext>();
builder.Services.AddSingleton<MongoDbSeeder>();
builder.Services.AddSingleton<DatabaseIndexInitializer>();
builder.Services.AddSingleton<MongoDbService>();
builder.Services.AddSingleton<JwtService>();

builder.Services.AddControllers();
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    // Uses the address visible to the application server. Forwarded proxy
    // headers are intentionally not trusted until Render's proxy chain is
    // configured explicitly.
    options.AddPolicy("ai-chat", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 20,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0,
                AutoReplenishment = true
            }));

    options.AddPolicy("ai-image", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(10),
                QueueLimit = 0,
                AutoReplenishment = true
            }));

    options.AddPolicy("auth", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 10,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0,
                AutoReplenishment = true
            }));
});

builder.Services.AddMemoryCache();
builder.Services.AddHttpClient("wildlife", client =>
{
    client.Timeout = TimeSpan.FromSeconds(20);
    client.DefaultRequestHeaders.UserAgent.ParseAdd(
        "WildSphereVirtualZoo/1.0 (educational wildlife explorer)");
});
builder.Services.AddHttpClient<GeminiChatService>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(45);
});
builder.Services.AddOpenApi();

var jwtKey = builder.Configuration["JWT:Key"];
if (string.IsNullOrWhiteSpace(jwtKey))
{
    throw new InvalidOperationException(
        "JWT:Key is missing. Configure it using User Secrets or environment variables.");
}

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["JWT:Issuer"] ?? "WildSphereAPI",
            ValidateAudience = true,
            ValidAudience = builder.Configuration["JWT:Audience"] ?? "WildSphereUsers",
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromMinutes(1)
        };

        // Reject tokens immediately after an account is disabled, an Admin
        // role is changed, or the password is changed.
        options.Events = new JwtBearerEvents
        {
            OnTokenValidated = async context =>
            {
                var userId = context.Principal?.FindFirst("userId")?.Value;
                if (!ObjectId.TryParse(userId, out _))
                {
                    context.Fail("The account token is invalid.");
                    return;
                }

                try
                {
                    var database = context.HttpContext.RequestServices
                        .GetRequiredService<MongoDbContext>();
                    var user = await database.Users
                        .Find(item => item.Id == userId)
                        .FirstOrDefaultAsync(context.HttpContext.RequestAborted);

                    var role = context.Principal?.FindFirst(ClaimTypes.Role)?.Value;
                    var versionText = context.Principal?.FindFirst("tokenVersion")?.Value;

                    // Tokens issued before TokenVersion was introduced are treated
                    // as version 0 so existing signed-in users are not logged out.
                    var tokenVersion = int.TryParse(versionText, out var parsedVersion)
                        ? parsedVersion
                        : 0;

                    if (user == null ||
                        !user.IsActive ||
                        !string.Equals(role, user.Role, StringComparison.Ordinal) ||
                        tokenVersion != user.TokenVersion)
                    {
                        context.Fail("The account is inactive or its security permissions have changed.");
                    }
                }
                catch (OperationCanceledException) when (context.HttpContext.RequestAborted.IsCancellationRequested)
                {
                    throw;
                }
                catch (Exception exception)
                {
                    var logger = context.HttpContext.RequestServices
                        .GetRequiredService<ILoggerFactory>()
                        .CreateLogger("WildSphere.JwtValidation");
                    logger.LogError(exception, "Could not validate the account status for an access token.");
                    context.Fail("Account validation is temporarily unavailable.");
                }
            }
        };
    });

builder.Services.AddAuthorization();

builder.Services.AddCors(options =>
{
    options.AddPolicy("WildSphereFrontend", policy =>
    {
        policy.SetIsOriginAllowed(origin =>
        {
            if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri))
                return false;

            if (string.Equals(
                origin,
                "https://wilderness-wildlife-platform.onrender.com",
                StringComparison.OrdinalIgnoreCase))
                return true;

            if (uri.IsLoopback && uri.Scheme == Uri.UriSchemeHttp)
                return true;

            return uri.Scheme == Uri.UriSchemeHttps
                && uri.Host.EndsWith(".app.github.dev", StringComparison.OrdinalIgnoreCase);
        })
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});

var app = builder.Build();

await app.Services.GetRequiredService<MongoDbSeeder>().SeedAsync();
await app.Services.GetRequiredService<DatabaseIndexInitializer>().EnsureIndexesAsync();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseRouting();
app.UseCors("WildSphereFrontend");
app.UseAuthentication();
app.UseRateLimiter();
app.UseAuthorization();

app.MapControllers();
app.Run();
