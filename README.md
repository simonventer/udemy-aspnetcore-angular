# DVD Movie Store

Code from the Udemy course *Web Development with ASP.NET Core and Angular*.

The course records against ASP.NET Core 3.0, Angular 8 and SQL Server. This repo
follows the same lectures on a current stack.

| Course | This repo |
|---|---|
| ASP.NET Core 3.0 | .NET 11 |
| Angular 8 | Angular 22 |
| SQL Server LocalDB | PostgreSQL 18 |
| `Startup.cs` | `Program.cs` only |
| `dotnet new angular` | `dotnet new webapi` plus `ng new` |
| NgModule | Standalone components |

## Layout

- `Server` - ASP.NET Core Web API, EF Core, Npgsql
- `client` - Angular app, served by the Angular dev server in development

## Running it

PostgreSQL must be running on `localhost:5432`. Set your own password in
`Server/appsettings.Development.json`.

```powershell
cd Server
dotnet ef database update
dotnet run
```

One command starts both halves. SpaProxy launches `ng serve` and opens
`http://localhost:4200`. Calls to `/api/...` are proxied to the API on port 5049.

## Progress

Section 1 complete: project setup, EF Core data model, seeded database,
`SampleDataController`, and the Angular repository displaying one movie.
