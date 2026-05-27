using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Logging;
using System;
using System.Threading.Tasks;

namespace Clinnova.Backend;

public sealed class AppDbConnectionDiagnostics
{
    private readonly string _connectionString;
    private readonly ILogger<AppDbConnectionDiagnostics> _logger;

    public AppDbConnectionDiagnostics(string connectionString, ILogger<AppDbConnectionDiagnostics> logger)
    {
        _connectionString = connectionString;
        _logger = logger;
    }

    public async Task RunAsync()
    {
        try
        {
            var sqlConnectionStringBuilder = new SqlConnectionStringBuilder(_connectionString);

            // This does not guarantee schema exists; it only validates connectivity/login.
            await using var conn = new SqlConnection(sqlConnectionStringBuilder.ConnectionString);
            await conn.OpenAsync();

            _logger.LogInformation("[DB] Connected successfully to SQL Server. DataSource={DataSource}; InitialCatalog={InitialCatalog}",
                sqlConnectionStringBuilder.DataSource,
                sqlConnectionStringBuilder.InitialCatalog);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "[DB] SQL connectivity failed. ConnectionString={ConnectionString}", SafeRedact(_connectionString));
        }
    }

    private static string SafeRedact(string connectionString)
    {
        try
        {
            var b = new SqlConnectionStringBuilder(connectionString);
            if (b.ContainsKey("User ID")) b.UserID = "REDACTED";
            if (b.ContainsKey("Password")) b.Password = "REDACTED";
            if (b.ContainsKey("Persist Security Info")) b["Persist Security Info"] = "REDACTED";
            return b.ToString();
        }
        catch
        {
            return "<unable-to-parse-connection-string>";
        }
    }
}

