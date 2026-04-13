using System.ComponentModel.DataAnnotations;

namespace ECommerce.API.Models.Entities
{
    public class User
    {
        public int Id { get; set; }

        [Required]
        public string UserName { get; set; }

        [Required]
        public string PasswordHash { get; set; }

        public int RoleId { get; set; }

        public Role Role { get; set; }

        // Navigation
        public ICollection<Product> Products { get; set; } // لو ProductOwner
        public Cart Cart { get; set; }
    }
}
