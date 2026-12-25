using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[Route("api/seasons")]
[ApiController]
public class SeasonsController(ISeasonsService seasonsService) : ControllerBase
{
    private readonly ISeasonsService _seasonsService = seasonsService;

    [HttpGet]
    public async Task<IActionResult> GetSeasons()
    {
        var seasons = await _seasonsService.GetSeasons();
        return Ok(seasons);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> AddSeason([FromBody] CreateSeasonDto dto)
    {
        var season = await _seasonsService.AddSeason(dto);
        return CreatedAtAction(nameof(GetSeasons), new { id = season.Id }, season);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSeason(int id, [FromBody] UpdateSeasonDto dto)
    {
        var season = await _seasonsService.UpdateSeason(id, dto);
        return Ok(season);
    }
}
