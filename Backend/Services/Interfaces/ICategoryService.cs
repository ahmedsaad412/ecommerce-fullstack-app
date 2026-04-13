using ECommerce.API.Models.DTOs;

namespace ECommerce.API.Services.Interfaces
{
    public interface ICategoryService
    {
        Task<IEnumerable<CategoryDto>> GetAll();
        Task<CategoryDto> Create(CreateCategoryDto dto);
        Task<string> Delete(int id);
    }
}
