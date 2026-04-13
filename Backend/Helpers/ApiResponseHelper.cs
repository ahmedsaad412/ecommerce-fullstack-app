namespace ECommerce.API.Helpers
{
    public static class ApiResponseHelper
    {
        public static ApiResponse<T> Success<T>(T data, string message = "Success")
        {
            return new ApiResponse<T>(data, message);
        }

        public static ApiResponse<T> Fail<T>(string message, List<string> errors = null)
        {
            return new ApiResponse<T>(message, errors);
        }
    }
}
