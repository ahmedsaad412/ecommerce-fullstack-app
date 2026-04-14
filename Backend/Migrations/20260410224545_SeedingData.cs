using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECommerce.API.Migrations
{
    /// <inheritdoc />
    public partial class SeedingData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Roles",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Admin" },
                    { 2, "ProductOwner" },
                    { 3, "User" }
                });
            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "UserName", "PasswordHash", "RoleId" },
                values: new object[,]
                {
                  { 1, "admin", "AQAAAAIAAYagAAAAENPC8EI8zJ2D1/M5ahWta0LocnZJHym1sa2eTmnA+nnnlG8sBr7XFJi0/XzCCfc04Q==", 1 },
                  { 2, "owner1", "AQAAAAIAAYagAAAAENPC8EI8zJ2D1/M5ahWta0LocnZJHym1sa2eTmnA+nnnlG8sBr7XFJi0/XzCCfc04Q==", 2 },
                  { 3, "user1", "AQAAAAIAAYagAAAAENPC8EI8zJ2D1/M5ahWta0LocnZJHym1sa2eTmnA+nnnlG8sBr7XFJi0/XzCCfc04Q==", 3 }
                });

            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Electronics" },
                    { 2, "Books" },
                    { 3, "Clothing" }
                });
            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Name", "Description", "Price", "Stock", "CategoryId", "OwnerId" },
                values: new object[,]
                {
                    { 1, "Laptop", "Gaming laptop", 25000m, 10, 1, 2 },
                    { 2, "Headphones", "Wireless headphones", 1500m, 25, 1, 2 },
                    { 3, "Novel Book", "Fiction book", 300m, 50, 2, 2 },
                    { 4, "T-Shirt", "Cotton t-shirt", 200m, 100, 3, 2 }
                });

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData("Products", "Id", new object[] { 1, 2, 3, 4 });
            migrationBuilder.DeleteData("Categories", "Id", new object[] { 1, 2, 3 });
            migrationBuilder.DeleteData("Users", "Id", new object[] { 1, 2, 3 });
            migrationBuilder.DeleteData("Roles", "Id", new object[] { 1, 2, 3 });
        }
    }
}
