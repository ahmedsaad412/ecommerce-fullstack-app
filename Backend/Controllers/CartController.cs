using ECommerce.API.Helpers;
using ECommerce.API.Models.DTOs;
using ECommerce.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CartController : ControllerBase
    { 
        private readonly ICartService _cartService;
        public CartController(ICartService cartService)
        {
            _cartService = cartService;
        }
        [Authorize(Roles = "User")]
        [HttpPost("add")]
        public async Task<IActionResult> AddToCart(AddToCartDto dto)
        {
            try
            {
                var userId = int.Parse(User.FindFirst("id").Value);

                var result = await _cartService.AddToCart(userId, dto);

                return Ok(ApiResponseHelper.Success(result, "Added to cart"));
            }
            catch (Exception ex)
            {
                return BadRequest(ApiResponseHelper.Fail<string>(ex.Message));
            }
        }

        [Authorize(Roles = "User")]
        [HttpGet]
        public async Task<IActionResult> GetCart()
        {
            var userId = int.Parse(User.FindFirst("id").Value);

            var cart = await _cartService.GetCart(userId);

            return Ok(ApiResponseHelper.Success(cart, "Cart retrieved successfully"));
        }
        [Authorize(Roles = "User")]
        [HttpPut("update")]
        public async Task<IActionResult> UpdateCartItem(UpdateCartItemDto dto)
        {
            var userId = int.Parse(User.FindFirst("id").Value);

            var result = await _cartService.UpdateCartItem(userId, dto);

            return Ok(ApiResponseHelper.Success(result, "Cart updated"));
        }
    }
}
