namespace ECommerce.API.Helpers
{
    public class ApiResponse<T>
    {
        public bool Status { get; set; }
        public string Message { get; set; }
        public T Data { get; set; }
        public List<string> Errors { get; set; }

        public ApiResponse()
        {
            Errors = new List<string>();
        }

        // Success constructor
        public ApiResponse(T data, string message = "Success")
        {
            Status = true;
            Message = message;
            Data = data;
            Errors = new List<string>();
        }

        // Fail constructor
        public ApiResponse(string message, List<string> errors = null)
        {
            Status = false;
            Message = message;
            Errors = errors ?? new List<string>();
        }
    }
}
