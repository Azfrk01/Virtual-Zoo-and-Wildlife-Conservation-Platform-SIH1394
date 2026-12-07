using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using VirtualZoo.API.Data;
using VirtualZoo.API.Models.Animals;

namespace VirtualZoo.API.Controllers;

/// <summary>
/// Provides conservation summaries calculated only from the animal records
/// stored in WildSphere. These counts describe the catalogue, not global
/// wildlife population estimates.
/// </summary>
[ApiController]
[Route("api/conservation")]
public sealed class ConservationController : ControllerBase
{
    private readonly MongoDbContext _db;

    public ConservationController(MongoDbContext db)
    {
        _db = db;
    }

    [HttpGet("overview")]
    public async Task<IActionResult> GetOverview(CancellationToken cancellationToken)
    {
        var animals = await _db.Animals
            .Find(Builders<Animal>.Filter.Empty)
            .Project(a => new
            {
                a.Name,
                a.ScientificName,
                a.Category,
                a.Habitat,
                a.Region,
                a.ConservationStatus,
                a.IsExtinct,
                a.IsFeatured
            })
            .ToListAsync(cancellationToken);

        var statusBreakdown = animals
            .GroupBy(a => string.IsNullOrWhiteSpace(a.ConservationStatus)
                ? "Not specified"
                : a.ConservationStatus.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(group => new
            {
                status = group.Key,
                catalogueCount = group.Count()
            })
            .OrderByDescending(item => item.catalogueCount)
            .ToList();

        var habitatBreakdown = animals
            .GroupBy(a => string.IsNullOrWhiteSpace(a.Habitat)
                ? "Not specified"
                : a.Habitat.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(group => new
            {
                habitat = group.Key,
                catalogueCount = group.Count()
            })
            .OrderByDescending(item => item.catalogueCount)
            .Take(10)
            .ToList();

        var regionBreakdown = animals
            .GroupBy(a => string.IsNullOrWhiteSpace(a.Region)
                ? "Not specified"
                : a.Region.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(group => new
            {
                region = group.Key,
                catalogueCount = group.Count()
            })
            .OrderByDescending(item => item.catalogueCount)
            .Take(10)
            .ToList();

        var atRiskStatuses = new HashSet<string>(
            ["Critically Endangered", "Endangered", "Vulnerable"],
            StringComparer.OrdinalIgnoreCase);

        return Ok(new
        {
            success = true,
            dataScope = "WildSphere catalogue records; not global population totals",
            generatedAt = DateTime.UtcNow,
            summary = new
            {
                totalSpeciesInCatalogue = animals.Count,
                extinctSpeciesInCatalogue = animals.Count(a => a.IsExtinct),
                livingSpeciesInCatalogue = animals.Count(a => !a.IsExtinct),
                atRiskSpeciesInCatalogue = animals.Count(a =>
                    !a.IsExtinct && atRiskStatuses.Contains(a.ConservationStatus ?? "")),
                featuredLivingSpecies = animals.Count(a => a.IsFeatured && !a.IsExtinct)
            },
            statusBreakdown,
            habitatBreakdown,
            regionBreakdown
        });
    }
}
