using DVDMovie.Server.Models;
using Microsoft.EntityFrameworkCore;

// ASP.NET Core 3.0 (the course) had two files: Program.cs just started the host,
// and Startup.cs held ConfigureServices() and Configure(). Since .NET 6 there is
// only this file. Everything ABOVE builder.Build() is the old ConfigureServices.
// Everything BELOW it is the old Configure. That is the whole difference.
var builder = WebApplication.CreateBuilder(args);

// ---- was: Startup.ConfigureServices(IServiceCollection services) ----

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// The course writes Configuration["Data:Movies:ConnectionString"]. Startup got
// Configuration injected into its constructor. Here it hangs off the builder.
// The course also writes UseSqlServer. You are on Postgres, so it is UseNpgsql.
// Everything else about AddDbContext is unchanged since 3.0.
builder.Services.AddDbContext<DataContext>(opts =>
    opts.UseNpgsql(builder.Configuration["Data:Movies:ConnectionString"]));

// Scans this assembly for classes ending in "Controller" and registers them,
// along with the JSON formatting and model binding they need.
// The course's 3.0 Startup.cs had this in ConfigureServices. Your webapi template
// left it out because it was built for minimal APIs - the app.MapGet style below.
builder.Services.AddControllers();

var app = builder.Build();

// ---- was: Startup.Configure(IApplicationBuilder app, IHostingEnvironment env) ----

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseDefaultFiles();
app.UseStaticFiles();
// Reads the [Route] and [HttpGet] attributes on your controllers and turns them
// into real URLs. [Route("api/[controller]")] + [HttpGet("[action]")] becomes
// /api/SampleData/GetMovie. Without this the controller compiles but is never called.
// The course's 3.0 Configure wrapped it: app.UseEndpoints(e => e.MapControllers()).
// The UseEndpoints wrapper went away in .NET 6. You call MapControllers directly.
app.MapControllers();

var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast =  Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.MapFallbackToFile("index.html");

// The course calls SeedData.SeedDatabase(context) from Configure, where it could
// ask for a DataContext as a method parameter. There is no Configure method now,
// so you ask the container yourself. DataContext is registered "scoped", meaning
// one instance per HTTP request, and there is no request here. CreateScope()
// makes a short-lived scope so a DataContext can exist, and the `using` disposes
// it once seeding is done.
using (var scope = app.Services.CreateScope())
{
    SeedData.SeedDatabase(scope.ServiceProvider.GetRequiredService<DataContext>());
}

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
