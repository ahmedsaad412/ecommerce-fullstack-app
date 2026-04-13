using ECommerce.API.Models.DTOs;

namespace ECommerce.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<string> Register(RegisterDto dto);
        Task<string> Login(LoginDto dto);
    }
}
