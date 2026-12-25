using backend.Data;
using backend.Entities;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Services;

public class SeasonsService(AppDbContext context) : ISeasonsService
{
    private readonly AppDbContext _context = context;

    public async Task<List<SeasonDto>> GetSeasons()
    {
        var seasons = await _context.Seasons.ToListAsync();
        return seasons.Select(s => new SeasonDto
        {
            Id = s.Id,
            Year = s.Year,
            Type = s.Type.ToString(),
            StartDate = s.StartDate,
            EndDate = s.EndDate,
            Name = s.Name
        }).ToList();
    }

    public async Task<SeasonDto> AddSeason(CreateSeasonDto dto)
    {
        var seasonType = ValidateAndParseSeason(dto.Type, dto.Year, dto.StartDate, dto.EndDate);

        var season = new Season
        {
            Year = dto.Year,
            Type = seasonType,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate
        };

        _context.Seasons.Add(season);
        await _context.SaveChangesAsync();

        return MapToDto(season);
    }

    public async Task<SeasonDto> UpdateSeason(int id, UpdateSeasonDto dto)
    {
        var season = await _context.Seasons.FindAsync(id)
            ?? throw new KeyNotFoundException("Season not found.");

        var seasonType = ValidateAndParseSeason(dto.Type, dto.Year, dto.StartDate, dto.EndDate);

        season.Year = dto.Year;
        season.Type = seasonType;
        season.StartDate = dto.StartDate;
        season.EndDate = dto.EndDate;

        await _context.SaveChangesAsync();

        return MapToDto(season);
    }

    private static SeasonType ValidateAndParseSeason(string type, int year, DateOnly startDate, DateOnly endDate)
    {
        if (!Enum.TryParse<SeasonType>(type, true, out var seasonType))
        {
            throw new ArgumentException("Invalid season type. Allowed values are 'Spring' or 'Autumn'.");
        }

        if (year <= 0)
        {
            throw new ArgumentException("Year must be a positive value.");
        }

        if (startDate == default || endDate == default)
        {
            throw new ArgumentException("StartDate and EndDate must be valid, non-default dates.");
        }

        if (endDate < startDate)
        {
            throw new ArgumentException("EndDate cannot be earlier than StartDate.");
        }

        return seasonType;
    }

    private static SeasonDto MapToDto(Season season) => new()
    {
        Id = season.Id,
        Year = season.Year,
        Type = season.Type.ToString(),
        StartDate = season.StartDate,
        EndDate = season.EndDate,
        Name = season.Name
    };
}
