using Clinnova.Common.Entities;
using Clinnova.Backend.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace Clinnova.Backend.Data;

public class ClinnovaDbContextFactory : IDesignTimeDbContextFactory<ClinnovaDbContext>
{
    public ClinnovaDbContext CreateDbContext(string[] args)
    {
        // Ensures EF tooling can create the context at design-time.
        var basePath = Directory.GetCurrentDirectory();

        var config = new ConfigurationBuilder()
            .SetBasePath(basePath)
            .AddJsonFile("appsettings.json", optional: true)
            .Build();

        var connectionString = config.GetConnectionString("DefaultConnection")
                                 ?? throw new InvalidOperationException("ConnectionStrings:DefaultConnection is not configured");

        var optionsBuilder = new DbContextOptionsBuilder<ClinnovaDbContext>();
        optionsBuilder.UseSqlServer(connectionString);

        return new ClinnovaDbContext(optionsBuilder.Options);
    }
}

