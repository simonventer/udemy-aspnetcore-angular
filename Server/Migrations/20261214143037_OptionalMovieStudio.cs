using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Server.Migrations;

/// <inheritdoc />
public partial class _20261214143037_OptionalMovieStudio : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies");

        migrationBuilder.AlterColumn<long>(
            name: "StudioId",
            table: "Movies",
            type: "bigint",
            nullable: true,
            oldClrType: typeof(long),
            oldType: "bigint");

        migrationBuilder.AddForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies",
            column: "StudioId",
            principalTable: "Studios",
            principalColumn: "StudioId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies");

        migrationBuilder.AlterColumn<long>(
            name: "StudioId",
            table: "Movies",
            type: "bigint",
            nullable: false,
            defaultValue: 0L,
            oldClrType: typeof(long),
            oldType: "bigint",
            oldNullable: true);

        migrationBuilder.AddForeignKey(
            name: "FK_Movies_Studios_StudioId",
            table: "Movies",
            column: "StudioId",
            principalTable: "Studios",
            principalColumn: "StudioId",
            onDelete: ReferentialAction.Cascade);
    }
}
