using ECommerce.API.Models.DTOs;

namespace ECommerce.API.Services.Interfaces
{
    public interface ICartService
    {
        Task<string> AddToCart(int userId, AddToCartDto dto);
        Task<CartDto> GetCart(int userId);
        Task<string> UpdateCartItem(int userId, UpdateCartItemDto dto);
    }
}
