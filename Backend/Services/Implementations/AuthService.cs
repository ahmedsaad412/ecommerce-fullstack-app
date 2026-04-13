using ECommerce.API.Helpers;
using ECommerce.API.Models.DTOs;
using ECommerce.API.Models.Entities;
using ECommerce.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ECommerce.API.Services.Implementations
{


    public class AuthService : IAuthService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;
        private readonly PasswordService _passwordService;
        public AuthService(AppDbContext context, IConfiguration config, PasswordService passwordService)
        {
            _context = context;
            _config = config;
            _passwordService = passwordService;
        }

        public async Task<string> Register(RegisterDto dto)
        {
            var user = new User
            {
                UserName = dto.UserName,
                RoleId = dto.RoleId == 2 ? 2 : 3
            };
            user.PasswordHash = _passwordService.HashPassword(user, dto.Password);
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            user.Role= _context.Roles.FirstOrDefault(r=>r.Id==dto.RoleId);
            return GenerateToken(user);
        }

        public async Task<string> Login(LoginDto dto)
        {
            var user = await _context.Users
     .Include(x => x.Role)
     .FirstOrDefaultAsync(x => x.UserName == dto.UserName);

            if (user == null)
                throw new Exception("Invalid credentials");

            var isValid = _passwordService.VerifyPassword(user, user.PasswordHash, dto.Password);

            if (!isValid)
                throw new Exception("Invalid credentials");

            return GenerateToken(user);
        }

        private string GenerateToken(User user)
        {
            var claims = new[]
            {
            new Claim("id", user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.UserName),
            new Claim(ClaimTypes.Role, user.Role.Name)
        };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"]));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddMinutes(double.Parse(_config["Jwt:DurationInMinutes"])),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
