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
