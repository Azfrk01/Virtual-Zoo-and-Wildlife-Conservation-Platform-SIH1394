using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using System.Net.Http;
using System.Net.Http.Json;

namespace VirtualZoo.API.Controllers;

[ApiController]
[Route("api/wildlife")]
public class WildlifeDataController : ControllerBase
{
    private readonly IHttpClientFactory _clients;
    private readonly IMemoryCache _cache;
    private readonly IConfiguration _configuration;
    public WildlifeDataController(IHttpClientFactory clients, IMemoryCache cache, IConfiguration configuration)
    { _clients=clients; _cache=cache; _configuration=configuration; }

    [HttpGet("maps-key")]
    public IActionResult MapsKey()
    {
        var key=_configuration["GOOGLE_MAPS_EMBED_API_KEY"];
        if(string.IsNullOrWhiteSpace(key)) return NotFound(new {message="Maps Embed API key not configured."});
        return Ok(new {key});
    }

    [HttpGet("inat-search")]
    public async Task<IActionResult> InatSearch([FromQuery] string q)
    {
        if(string.IsNullOrWhiteSpace(q)) return BadRequest(new {message="Enter a species name."});
        var key="inat-search:"+q.ToLowerInvariant();
        if(_cache.TryGetValue(key,out object? cached)) return Ok(cached);
        var client=_clients.CreateClient("wildlife");
        var url="https://api.inaturalist.org/v1/taxa/autocomplete?q="+Uri.EscapeDataString(q)+"&per_page=12";
        var result=await client.GetFromJsonAsync<object>(url);
        _cache.Set(key,result,TimeSpan.FromMinutes(20)); return Ok(result);
    }

    [HttpGet("inat-observations")]
    public async Task<IActionResult> InatObservations([FromQuery] int taxonId, [FromQuery] string? place, [FromQuery] int limit=12)
    {
        if(taxonId<=0) return BadRequest(new {message="Invalid taxon ID."});
        limit=Math.Clamp(limit,1,30);
        var key=$"inat-observations:{taxonId}:{place}:{limit}";
        if(_cache.TryGetValue(key,out object? cached)) return Ok(cached);
        var query=$"taxon_id={taxonId}&photos=true&quality_grade=research&per_page={limit}&order=desc&order_by=observed_on";
        if(!string.IsNullOrWhiteSpace(place)) query+="&place_id="+Uri.EscapeDataString(place);
        var result=await _clients.CreateClient("wildlife").GetFromJsonAsync<object>("https://api.inaturalist.org/v1/observations?"+query);
        _cache.Set(key,result,TimeSpan.FromMinutes(30)); return Ok(result);
    }

    [HttpGet("gbif-search")]
    public async Task<IActionResult> GbifSearch([FromQuery] string q)
    {
        if(string.IsNullOrWhiteSpace(q)) return BadRequest(new {message="Enter a species name."});
        var key="gbif-search:"+q.ToLowerInvariant();
        if(_cache.TryGetValue(key,out object? cached)) return Ok(cached);
        var result=await _clients.CreateClient("wildlife").GetFromJsonAsync<object>("https://api.gbif.org/v1/species/match?name="+Uri.EscapeDataString(q)+"&verbose=true");
        _cache.Set(key,result,TimeSpan.FromHours(12));return Ok(result);
    }

    [HttpGet("gbif-occurrences")]
    public async Task<IActionResult> GbifOccurrences([FromQuery] int taxonKey, [FromQuery] int limit=20)
    {
        if(taxonKey<=0) return BadRequest(new {message="Invalid GBIF taxon key."});
        limit=Math.Clamp(limit,1,30);
        var key=$"gbif-occurrences:{taxonKey}:{limit}";
        if(_cache.TryGetValue(key,out object? cached)) return Ok(cached);
        var result=await _clients.CreateClient("wildlife").GetFromJsonAsync<object>($"https://api.gbif.org/v1/occurrence/search?taxonKey={taxonKey}&hasCoordinate=true&limit={limit}");
        _cache.Set(key,result,TimeSpan.FromHours(6));return Ok(result);
    }

    [HttpGet("research")]
    public async Task<IActionResult> Research([FromQuery] string q, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(q) || q.Trim().Length > 100)
            return BadRequest(new { message = "Enter a species name (maximum 100 characters)." });
        var term = q.Trim();
        var cacheKey = "wildlife-research:" + term.ToLowerInvariant();
        if (_cache.TryGetValue(cacheKey, out object? cached)) return Ok(cached);
        var client = _clients.CreateClient("wildlife");
        try
        {
            var encoded = Uri.EscapeDataString(term);
            using var inatResponse = await client.GetAsync("https://api.inaturalist.org/v1/taxa/autocomplete?q=" + encoded + "&per_page=5", cancellationToken);
            inatResponse.EnsureSuccessStatusCode();
            using var inatJson = System.Text.Json.JsonDocument.Parse(await inatResponse.Content.ReadAsStringAsync(cancellationToken));
            using var gbifResponse = await client.GetAsync("https://api.gbif.org/v1/species/match?name=" + encoded + "&verbose=true", cancellationToken);
            gbifResponse.EnsureSuccessStatusCode();
            using var gbifJson = System.Text.Json.JsonDocument.Parse(await gbifResponse.Content.ReadAsStringAsync(cancellationToken));
            var taxa = inatJson.RootElement.TryGetProperty("results", out var results)
                ? results.EnumerateArray().Take(5).Select(item => new
                {
                    id = item.TryGetProperty("id", out var id) ? id.GetInt32() : 0,
                    name = item.TryGetProperty("name", out var name) ? name.GetString() : null,
                    preferredCommonName = item.TryGetProperty("preferred_common_name", out var common) ? common.GetString() : null,
                    rank = item.TryGetProperty("rank", out var rank) ? rank.GetString() : null,
                    sourceUrl = item.TryGetProperty("id", out var taxonId) ? "https://www.inaturalist.org/taxa/" + taxonId.GetInt32() : null
                }).ToList()
                : [];
            var gbif = gbifJson.RootElement;
            var gbifMatch = new
            {
                usageKey = gbif.TryGetProperty("usageKey", out var usageKey) ? usageKey.GetInt32() : 0,
                scientificName = gbif.TryGetProperty("scientificName", out var scientificName) ? scientificName.GetString() : null,
                canonicalName = gbif.TryGetProperty("canonicalName", out var canonical) ? canonical.GetString() : null,
                rank = gbif.TryGetProperty("rank", out var gbifRank) ? gbifRank.GetString() : null,
                status = gbif.TryGetProperty("status", out var status) ? status.GetString() : null,
                matchType = gbif.TryGetProperty("matchType", out var matchType) ? matchType.GetString() : null,
                confidence = gbif.TryGetProperty("confidence", out var confidence) ? confidence.GetInt32() : 0,
                sourceUrl = gbif.TryGetProperty("usageKey", out var key) ? "https://www.gbif.org/species/" + key.GetInt32() : null
            };
            object? occurrenceSummary = null;
            var matchedTaxonKey = gbifMatch.usageKey;
            if (matchedTaxonKey > 0 && (string.Equals(gbifMatch.matchType, "EXACT", StringComparison.OrdinalIgnoreCase) || gbifMatch.confidence >= 90))
            {
                try
                {
                    var occurrenceUrl = $"https://api.gbif.org/v1/occurrence/search?taxonKey={matchedTaxonKey}&facet=country&facetLimit=10&limit=0";
                    using var occurrenceResponse = await client.GetAsync(occurrenceUrl, cancellationToken);
                    occurrenceResponse.EnsureSuccessStatusCode();
                    using var occurrenceJson = System.Text.Json.JsonDocument.Parse(await occurrenceResponse.Content.ReadAsStringAsync(cancellationToken));
                    var root = occurrenceJson.RootElement;
                    var countries = new List<object>();
                    if (root.TryGetProperty("facets", out var facets))
                    {
                        foreach (var facet in facets.EnumerateArray())
                        {
                            if (!facet.TryGetProperty("counts", out var counts)) continue;
                            foreach (var country in counts.EnumerateArray().Take(10))
                            {
                                countries.Add(new
                                {
                                    code = country.TryGetProperty("name", out var countryName) ? countryName.GetString() : null,
                                    records = country.TryGetProperty("count", out var countryCount) ? countryCount.GetInt64() : 0
                                });
                            }
                        }
                    }
                    occurrenceSummary = new
                    {
                        totalOccurrenceRecords = root.TryGetProperty("count", out var totalCount) ? totalCount.GetInt64() : 0,
                        topCountriesByRecordCount = countries,
                        source = "GBIF occurrence search",
                        sourceUrl = occurrenceUrl,
                        interpretation = "Indexed occurrence records, not a population estimate or a measure of abundance."
                    };
                }
                catch (HttpRequestException)
                {
                    occurrenceSummary = new { unavailable = true, message = "GBIF occurrence summary is temporarily unavailable." };
                }
                catch (System.Text.Json.JsonException)
                {
                    occurrenceSummary = new { unavailable = true, message = "GBIF returned an unreadable occurrence summary." };
                }
            }
            else
            {
                occurrenceSummary = new { unavailable = true, message = "Skipped because the GBIF taxonomic match was not sufficiently confident." };
            }

            var response = new
            {
                query = term,
                retrievedAt = DateTimeOffset.UtcNow,
                notice = "Taxonomy/name matches only. These results are not population estimates, IUCN assessments, or proof of current geographic presence.",
                inaturalist = new { source = "iNaturalist Taxa API", sourceUrl = "https://api.inaturalist.org/v1/taxa/autocomplete?q=" + encoded + "&per_page=5", results = taxa },
                gbif = new { source = "GBIF Species Match API", result = gbifMatch },
                occurrenceSummary
            };
            _cache.Set(cacheKey, response, TimeSpan.FromHours(6));
            return Ok(response);
        }
        catch (HttpRequestException)
        {
            return StatusCode(503, new { message = "Wildlife research sources are temporarily unavailable. Please retry shortly." });
        }
        catch (System.Text.Json.JsonException)
        {
            return StatusCode(502, new { message = "A wildlife research source returned an unreadable response." });
        }
    }
    [HttpGet("commons-images")]
    public async Task<IActionResult> CommonsImages([FromQuery] string q)
    {
        if(string.IsNullOrWhiteSpace(q)) return BadRequest(new {message="Enter a species name."});
        var key="commons:"+q.ToLowerInvariant();
        if(_cache.TryGetValue(key,out object? cached)) return Ok(cached);
        var url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+Uri.EscapeDataString("file:"+q)+"&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640&format=json&origin=*";
        var result=await _clients.CreateClient("wildlife").GetFromJsonAsync<object>(url);
        _cache.Set(key,result,TimeSpan.FromHours(12));return Ok(result);
    }
}
