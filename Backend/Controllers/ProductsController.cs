using ECommerce.API.Helpers;
using ECommerce.API.Models.DTOs;
using ECommerce.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ECommerce.API.Controllers
{
    [ApiController]
    [Route("api/products")]
    public class ProductsController : ControllerBase
    {
        private readonly IProductService _service;

        public ProductsController(IProductService service)
        {
            _service = service;
        }

        [Authorize(Roles = "ProductOwner")]
        [HttpGet("my-products")]
        public async Task<IActionResult> GetMyProducts([FromQuery] int? categoryId)
        {
            var userId = int.Parse(User.FindFirst("id").Value);
            var products = await _service.GetProductsByOwner(userId, categoryId);

            return Ok(ApiResponseHelper.Success(products, "Products retrieved successfully"));
        }

        [Authorize(Roles = "ProductOwner")]
        [HttpPost]
        public async Task<IActionResult> Create(CreateProductDto dto)
        {
            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();

                return BadRequest(ApiResponseHelper.Fail<object>("Validation failed", errors));
            }
            var userrId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var userId = int.Parse(User.FindFirst("id").Value);

            var product = await _service.CreateProduct(dto, userId);

            return Ok(ApiResponseHelper.Success(product, "Product created successfully"));
        }
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int? categoryId)
        {
            var products = await _service.GetAllProducts(categoryId);

            return Ok(ApiResponseHelper.Success(products, "Products retrieved"));
        }
    }
}
