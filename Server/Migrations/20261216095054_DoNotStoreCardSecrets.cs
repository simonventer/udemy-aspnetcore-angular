using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Server.Migrations;

/// <inheritdoc />
public partial class _20261216095054_DoNotStoreCardSecrets : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "CardSecurityCode",
            table: "Payment");

        // Written by hand, and it has to run before the column is narrowed. Rows
        // saved before this migration hold a whole card number, and narrowing
        // the column under them fails on the first one that is longer than four
        // characters.
        migrationBuilder.Sql(@"UPDATE ""Payment"" SET ""CardNumber"" = right(""CardNumber"", 4);");

        migrationBuilder.AlterColumn<string>(
            name: "CardNumber",
            table: "Payment",
            type: "character varying(4)",
            maxLength: 4,
            nullable: false,
            oldClrType: typeof(string),
            oldType: "text");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        // Puts the columns back, never the data. The card numbers were cut down
        // and the security codes were dropped, and neither can be recovered.
        // That is the point of the migration, not a shortcoming of it.
        migrationBuilder.AlterColumn<string>(
            name: "CardNumber",
            table: "Payment",
            type: "text",
            nullable: false,
            oldClrType: typeof(string),
            oldType: "character varying(4)",
            oldMaxLength: 4);

        migrationBuilder.AddColumn<string>(
            name: "CardSecurityCode",
            table: "Payment",
            type: "text",
            nullable: false,
            defaultValue: "");
    }
}
