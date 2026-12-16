using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Server.Migrations;

/// <inheritdoc />
public partial class _20261216093436_Orders : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Payment",
            columns: table => new
            {
                PaymentId = table.Column<long>(type: "bigint", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                CardNumber = table.Column<string>(type: "text", nullable: false),
                CardExpiry = table.Column<string>(type: "text", nullable: false),
                CardSecurityCode = table.Column<string>(type: "text", nullable: false),
                Total = table.Column<decimal>(type: "numeric", nullable: false),
                AuthCode = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Payment", x => x.PaymentId);
            });

        migrationBuilder.CreateTable(
            name: "Orders",
            columns: table => new
            {
                OrderId = table.Column<long>(type: "bigint", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                Address = table.Column<string>(type: "text", nullable: false),
                PaymentId = table.Column<long>(type: "bigint", nullable: false),
                Shipped = table.Column<bool>(type: "boolean", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Orders", x => x.OrderId);
                table.ForeignKey(
                    name: "FK_Orders_Payment_PaymentId",
                    column: x => x.PaymentId,
                    principalTable: "Payment",
                    principalColumn: "PaymentId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "CartLine",
            columns: table => new
            {
                CartLineId = table.Column<long>(type: "bigint", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                MovieId = table.Column<long>(type: "bigint", nullable: false),
                Quantity = table.Column<int>(type: "integer", nullable: false),
                OrderId = table.Column<long>(type: "bigint", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_CartLine", x => x.CartLineId);
                table.ForeignKey(
                    name: "FK_CartLine_Orders_OrderId",
                    column: x => x.OrderId,
                    principalTable: "Orders",
                    principalColumn: "OrderId");
            });

        migrationBuilder.CreateIndex(
            name: "IX_CartLine_OrderId",
            table: "CartLine",
            column: "OrderId");

        migrationBuilder.CreateIndex(
            name: "IX_Orders_PaymentId",
            table: "Orders",
            column: "PaymentId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "CartLine");

        migrationBuilder.DropTable(
            name: "Orders");

        migrationBuilder.DropTable(
            name: "Payment");
    }
}
