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

    [HttpGet("population-trend")]
    public async Task<IActionResult> PopulationTrend([FromQuery] string scientificName, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(scientificName) || scientificName.Trim().Length > 120)
            return BadRequest(new { message = "Enter a valid scientific name (maximum 120 characters)." });

        var token = _configuration["IUCN:ApiKey"];
        if (string.IsNullOrWhiteSpace(token))
            return StatusCode(503, new { configured = false, message = "IUCN population research is not configured yet. The administrator must add the IUCN API token to the backend environment." });

        var parts = scientificName.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length < 2)
            return BadRequest(new { message = "A genus and species scientific name are required." });

        var genus = parts[0];
        var speciesName = parts[1];
        var cacheKey = "iucn-population-trend:" + (genus + " " + speciesName).ToLowerInvariant();
        if (_cache.TryGetValue(cacheKey, out object? cached)) return Ok(cached);

        var client = _clients.CreateClient("wildlife");
        client.DefaultRequestHeaders.Authorization =
            new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

        try
        {
            var lookupUrl = "https://api.iucnredlist.org/api/v4/taxa/scientific_name?genus_name="
                + Uri.EscapeDataString(genus) + "&species_name=" + Uri.EscapeDataString(speciesName);
            using var lookupResponse = await client.GetAsync(lookupUrl, cancellationToken);
            if (lookupResponse.StatusCode == System.Net.HttpStatusCode.NotFound)
                return NotFound(new { configured = true, available = false, message = "No IUCN Red List assessment was found for this species." });
            if (lookupResponse.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
                return StatusCode(429, new { message = "IUCN rate limit reached. Please wait before trying again." });
            lookupResponse.EnsureSuccessStatusCode();

            using var lookupJson = System.Text.Json.JsonDocument.Parse(await lookupResponse.Content.ReadAsStringAsync(cancellationToken));
            var root = lookupJson.RootElement;
            if (!root.TryGetProperty("assessments", out var assessments) || assessments.ValueKind != System.Text.Json.JsonValueKind.Array || assessments.GetArrayLength() == 0)
                return NotFound(new { configured = true, available = false, message = "IUCN has no assessment records for this species." });

            var records = assessments.EnumerateArray()
                .Select(item => new
                {
                    id = item.TryGetProperty("assessment_id", out var id) && id.TryGetInt64(out var idValue) ? idValue : 0,
                    latest = item.TryGetProperty("latest", out var latest) && latest.ValueKind == System.Text.Json.JsonValueKind.True,
                    date = item.TryGetProperty("assessment_date", out var date) ? date.GetString() : null,
                    year = item.TryGetProperty("year_published", out var year) ? year.ToString() : null,
                    category = item.TryGetProperty("red_list_category_code", out var category) ? category.GetString() : null,
                    url = item.TryGetProperty("url", out var url) ? url.GetString() : null,
                    trend = item.TryGetProperty("population_trend", out var trend) ? trend.ToString() : null,
                    global = item.TryGetProperty("scopes", out var scopes) && scopes.ValueKind == System.Text.Json.JsonValueKind.Array
                        && scopes.EnumerateArray().Any(scope => scope.TryGetProperty("code", out var code) && code.ToString() == "1")
                })
                .Where(item => item.id > 0)
                .OrderByDescending(item => item.global)
                .ThenByDescending(item => item.latest)
                .ThenByDescending(item => item.date)
                .ThenByDescending(item => item.year)
                .ToList();

            if (records.Count == 0)
                return NotFound(new { configured = true, available = false, message = "IUCN returned no usable assessment records for this species." });

            var selected = records.FirstOrDefault(item => item.global && item.latest)
                ?? records.FirstOrDefault(item => item.latest)
                ?? records[0];

            var trend = selected.trend;
            var assessmentUrl = selected.url;
            var assessmentDetailsAvailable = false;
            var threats = new List<object>();
            var conservationActions = new List<object>();
            try
            {
                var detailUrl = "https://api.iucnredlist.org/api/v4/assessment/" + selected.id;
                using var detailResponse = await client.GetAsync(detailUrl, cancellationToken);
                if (detailResponse.IsSuccessStatusCode)
                {
                    using var detailJson = System.Text.Json.JsonDocument.Parse(await detailResponse.Content.ReadAsStringAsync(cancellationToken));
                    var detail = detailJson.RootElement;
                    assessmentDetailsAvailable = true;
                    if (detail.TryGetProperty("population_trend", out var detailedTrend) && detailedTrend.ValueKind == System.Text.Json.JsonValueKind.String)
                        trend = detailedTrend.GetString();
                    if (detail.TryGetProperty("url", out var detailedUrl) && detailedUrl.ValueKind == System.Text.Json.JsonValueKind.String)
                        assessmentUrl = detailedUrl.GetString();
                    threats = ExtractIucnItems(detail, "threats");
                    conservationActions = ExtractIucnItems(detail, "conservation_actions");
                }
            }
            catch (HttpRequestException) { }
            catch (System.Text.Json.JsonException) { }

            var response = new
            {
                configured = true,
                available = true,
                scientificName = genus + " " + speciesName,
                populationTrend = string.IsNullOrWhiteSpace(trend) ? "Unknown / not recorded" : trend,
                latestAssessment = new { selected.id, selected.date, selected.year, selected.category, url = assessmentUrl, scope = selected.global ? "Global" : "Regional" },
                assessmentHistory = records.Take(5).Select(item => new
                {
                    item.id, item.date, item.year, item.category,
                    populationTrend = string.IsNullOrWhiteSpace(item.trend) ? "Not recorded" : item.trend,
                    item.url, scope = item.global ? "Global" : "Regional"
                }),
                assessmentDetailsAvailable,
                threats,
                conservationActions,
                populationEstimate = (object?)null,
                note = "This panel reports the population trend recorded in IUCN assessments; it does not calculate or infer a numeric population count.",
                source = "IUCN Red List of Threatened Species API v4",
                sourceUrl = "https://www.iucnredlist.org/",
                retrievedAt = DateTimeOffset.UtcNow
            };
            _cache.Set(cacheKey, response, TimeSpan.FromHours(12));
            return Ok(response);
        }
        catch (HttpRequestException)
        {
            return StatusCode(503, new { message = "IUCN Red List is temporarily unavailable. Please retry later." });
        }
        catch (System.Text.Json.JsonException)
        {
            return StatusCode(502, new { message = "IUCN returned an unreadable assessment response." });
        }
    }


    [HttpGet("country-biodiversity")]
    public async Task<IActionResult> CountryBiodiversity([FromQuery] string country, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(country) || !System.Text.RegularExpressions.Regex.IsMatch(country.Trim(), "^[A-Za-z]{2}$"))
            return BadRequest(new { message = "Provide a two-letter ISO country code, such as IN." });

        var countryCode = country.Trim().ToUpperInvariant();
        var cacheKey = "gbif-country-biodiversity:" + countryCode;
        if (_cache.TryGetValue(cacheKey, out object? cached)) return Ok(cached);

        var client = _clients.CreateClient("wildlife");
        var requestUrl = "https://api.gbif.org/v1/occurrence/search?country=" + countryCode
            + "&facet=speciesKey&facet=iucnRedListCategory&facet=basisOfRecord&facetLimit=10&limit=0";

        try
        {
            using var response = await client.GetAsync(requestUrl, cancellationToken);
            response.EnsureSuccessStatusCode();
            using var json = System.Text.Json.JsonDocument.Parse(await response.Content.ReadAsStringAsync(cancellationToken));
            var root = json.RootElement;
            var facets = new Dictionary<string, List<object>>(StringComparer.OrdinalIgnoreCase);
            if (root.TryGetProperty("facets", out var facetArray) && facetArray.ValueKind == System.Text.Json.JsonValueKind.Array)
            {
                foreach (var facet in facetArray.EnumerateArray())
                {
                    var field = facet.TryGetProperty("field", out var fieldValue) ? fieldValue.GetString() : null;
                    if (string.IsNullOrWhiteSpace(field) || !facet.TryGetProperty("counts", out var counts)) continue;
                    var values = new List<object>();
                    foreach (var item in counts.EnumerateArray().Take(10))
                    {
                        var name = item.TryGetProperty("name", out var nameValue) ? nameValue.ToString() : "";
                        var count = item.TryGetProperty("count", out var countValue) && countValue.TryGetInt64(out var parsed) ? parsed : 0;
                        values.Add(new { name, count });
                    }
                    facets[field] = values;
                }
            }

            var topTaxa = new List<object>();
            if (facets.TryGetValue("SPECIES_KEY", out var speciesFacets))
            {
                var lookups = speciesFacets.Take(5).Select(async item =>
                {
                    var raw = System.Text.Json.JsonSerializer.Serialize(item);
                    using var itemJson = System.Text.Json.JsonDocument.Parse(raw);
                    var name = itemJson.RootElement.GetProperty("name").GetString();
                    var count = itemJson.RootElement.GetProperty("count").GetInt64();
                    if (!long.TryParse(name, out var speciesKey)) return null;
                    try
                    {
                        using var taxonResponse = await client.GetAsync("https://api.gbif.org/v1/species/" + speciesKey, cancellationToken);
                        if (!taxonResponse.IsSuccessStatusCode) return (object)new { key = speciesKey, scientificName = "Taxon " + speciesKey, occurrenceRecords = count, sourceUrl = "https://www.gbif.org/species/" + speciesKey };
                        using var taxonJson = System.Text.Json.JsonDocument.Parse(await taxonResponse.Content.ReadAsStringAsync(cancellationToken));
                        var taxon = taxonJson.RootElement;
                        var scientificName = taxon.TryGetProperty("scientificName", out var scientific) ? scientific.GetString() : "Taxon " + speciesKey;
                        var canonicalName = taxon.TryGetProperty("canonicalName", out var canonical) ? canonical.GetString() : scientificName;
                        return (object)new { key = speciesKey, scientificName = canonicalName, occurrenceRecords = count, sourceUrl = "https://www.gbif.org/species/" + speciesKey };
                    }
                    catch { return (object)new { key = speciesKey, scientificName = "Taxon " + speciesKey, occurrenceRecords = count, sourceUrl = "https://www.gbif.org/species/" + speciesKey }; }
                });
                topTaxa.AddRange((await Task.WhenAll(lookups)).Where(item => item != null)!);
            }

            var result = new
            {
                country = countryCode,
                totalOccurrenceRecords = root.TryGetProperty("count", out var total) && total.TryGetInt64(out var totalCount) ? totalCount : 0,
                iucnCategoryRecords = facets.TryGetValue("IUCN_RED_LIST_CATEGORY", out var categories) ? categories : new List<object>(),
                occurrenceRecordTypes = facets.TryGetValue("BASIS_OF_RECORD", out var recordTypes) ? recordTypes : new List<object>(),
                mostRecordedTaxa = topTaxa,
                source = "GBIF Occurrence API",
                sourceUrl = requestUrl,
                retrievedAt = DateTimeOffset.UtcNow,
                interpretation = "Counts are indexed GBIF occurrence records. They are not a complete country species inventory, abundance estimates, or official national IUCN assessments. IUCN categories appear only where supplied with indexed occurrence records."
            };
            _cache.Set(cacheKey, result, TimeSpan.FromHours(6));
            return Ok(result);
        }
        catch (HttpRequestException)
        {
            return StatusCode(503, new { message = "GBIF country biodiversity data is temporarily unavailable. Please retry later." });
        }
        catch (System.Text.Json.JsonException)
        {
            return StatusCode(502, new { message = "GBIF returned an unreadable country biodiversity response." });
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
    private static List<object> ExtractIucnItems(System.Text.Json.JsonElement assessment, string propertyName)
    {
        var items = new List<object>();
        if (!assessment.TryGetProperty(propertyName, out var collection) ||
            collection.ValueKind != System.Text.Json.JsonValueKind.Array)
            return items;

        foreach (var entry in collection.EnumerateArray())
        {
            string? code = entry.TryGetProperty("code", out var codeValue) ? codeValue.ToString() : null;
            string? name = null;
            if (entry.TryGetProperty("description", out var description))
            {
                if (description.ValueKind == System.Text.Json.JsonValueKind.String)
                    name = description.GetString();
                else if (description.ValueKind == System.Text.Json.JsonValueKind.Object &&
                         description.TryGetProperty("en", out var english))
                    name = english.ToString();
            }
            if (string.IsNullOrWhiteSpace(name) && entry.TryGetProperty("name", out var nameValue))
                name = nameValue.ToString();
            if (!string.IsNullOrWhiteSpace(name) || !string.IsNullOrWhiteSpace(code))
                items.Add(new { code, name = name ?? "Description not provided" });
        }
        return items;
    }

}
