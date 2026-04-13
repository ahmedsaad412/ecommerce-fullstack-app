using ECommerce.API.Models.DTOs;
using ECommerce.API.Models.Entities;
using ECommerce.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ECommerce.API.Services.Implementations
{
    public class CartService : ICartService
    {
        private readonly AppDbContext _context;

        public CartService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<string> AddToCart(int userId, AddToCartDto dto)
        {
            var product = await _context.Products.FindAsync(dto.ProductId);

            if (product == null)
                throw new Exception("Product not found");

            // check stock
            if (dto.Quantity > product.Stock)
                throw new Exception("Quantity exceeds available stock");

            // get user cart
            var cart = await _context.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart == null)
            {
                cart = new Cart
                {
                    UserId = userId,
                    Items = new List<CartItem>()
                };

                _context.Carts.Add(cart);
            }

            // check if item exists
            var existingItem = cart.Items
                .FirstOrDefault(i => i.ProductId == dto.ProductId);

            if (existingItem != null)
            {
                var newQuantity = existingItem.Quantity + dto.Quantity;

                if (newQuantity > product.Stock)
                    throw new Exception("Quantity exceeds available stock");

                existingItem.Quantity = newQuantity;
            }
            else
            {
                cart.Items.Add(new CartItem
                {
                    ProductId = dto.ProductId,
                    Quantity = dto.Quantity
                });
            }

            await _context.SaveChangesAsync();

            return "Item added to cart";
        }
        public async Task<CartDto> GetCart(int userId)
        {
            var cart = await _context.Carts
                .Include(c => c.Items)
                .ThenInclude(i => i.Product)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart == null)
            {
                return new CartDto
                {
                    Items = new List<CartItemDto>(),
                    Total = 0
                };
            }

            var items = cart.Items.Select(i => new CartItemDto
            {
                ProductId = i.ProductId,
                ProductName = i.Product.Name,
                Price = i.Product.Price,
                Quantity = i.Quantity,
                SubTotal = i.Product.Price * i.Quantity
            }).ToList();

            var total = items.Sum(i => i.SubTotal);

            return new CartDto
            {
                Items = items,
                Total = total
            };
        }
        public async Task<string> UpdateCartItem(int userId, UpdateCartItemDto dto)
        {
            var cart = await _context.Carts
                .Include(c => c.Items)
                .FirstOrDefaultAsync(c => c.UserId == userId);

            if (cart == null)
                throw new KeyNotFoundException("Product not found");
            var item = cart.Items.FirstOrDefault(i => i.ProductId == dto.ProductId);

            if (item == null)
                throw new Exception("Item not found in cart");

            var product = await _context.Products.FindAsync(dto.ProductId);

            if (product == null)
                throw new Exception("Product not found");

            // ❗ لو 0 → حذف
            if (dto.Quantity == 0)
            {
                cart.Items.Remove(item);
                await _context.SaveChangesAsync();
                return "Item removed from cart";
            }

            // ❗ أقل من 0
            if (dto.Quantity < 0)
                throw new Exception("Quantity must be greater than 0");

            // ❗ check stock
            if (dto.Quantity > product.Stock)
                throw new Exception("Quantity exceeds available stock");

            // ✔ update
            item.Quantity = dto.Quantity;

            await _context.SaveChangesAsync();

            return "Cart updated successfully";
        }
    }
}
