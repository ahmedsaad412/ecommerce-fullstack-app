using System.ComponentModel.DataAnnotations;

namespace ECommerce.API.Models.Entities
{
    public class Product
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string Description { get; set; }

        [Required]
        public decimal Price { get; set; }

        public int Stock { get; set; }

        // Relations
        public int CategoryId { get; set; }
        public Category Category { get; set; }

        public int OwnerId { get; set; }
        public User Owner { get; set; }
    }
}
