using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Server.Migrations;

/// <inheritdoc />
public partial class _20261215090909_ChangeDeleteBehaviour : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies");

        migrationBuilder.AddForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies",
            column: "StudioId",
            principalTable: "Studios",
            principalColumn: "StudioId",
            onDelete: ReferentialAction.SetNull);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies");

        migrationBuilder.AddForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies",
            column: "StudioId",
            principalTable: "Studios",
            principalColumn: "StudioId");
    }
}
