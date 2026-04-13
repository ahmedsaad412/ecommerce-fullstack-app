using ECommerce.API.Models.DTOs;

namespace ECommerce.API.Services.Interfaces
{
    public interface IProductService
    {
        Task<IEnumerable<ProductDto>> GetProductsByOwner(int ownerId , int? categoryId);
        Task<ProductDto> CreateProduct(CreateProductDto dto, int ownerId);
        Task<IEnumerable<ProductDto>> GetAllProducts(int? categoryId);
    }
}
