namespace ECommerce.API.Helpers
{
    using ECommerce.API.Models.Entities;
    using Microsoft.AspNetCore.Identity;

    public class PasswordService
    {
        private readonly PasswordHasher<User> _hasher;

        public PasswordService()
        {
            _hasher = new PasswordHasher<User>();
        }

        public string HashPassword(User user, string password)
        {
            return _hasher.HashPassword(user, password);
        }

        public bool VerifyPassword(User user, string hashedPassword, string inputPassword)
        {
            var result = _hasher.VerifyHashedPassword(user, hashedPassword, inputPassword);

            return result == PasswordVerificationResult.Success;
        }
    }
}
