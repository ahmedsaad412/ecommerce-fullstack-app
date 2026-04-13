using System.ComponentModel.DataAnnotations;

namespace ECommerce.API.Models.Entities
{
    public class Role
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } // Admin, ProductOwner, User

        public ICollection<User> Users { get; set; }
    }
}
