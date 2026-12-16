using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace DVDMovie.Server.Models
{
    public class Order
    {
        // [BindNever] keeps these out of model binding, so a caller cannot post
        // its own order id or mark its own order shipped.
        [BindNever]
        public long OrderId { get; set; }

        [Required]
        public string Name { get; set; } = "";

        [Required]
        public string Address { get; set; } = "";

        [Required]
        public Payment Payment { get; set; } = new Payment();

        public IEnumerable<CartLine> Movies { get; set; } = new List<CartLine>();

        [BindNever]
        public bool Shipped { get; set; }
    }

    public class Payment
    {
        [BindNever]
        public long PaymentId { get; set; }

        [Required]
        public string CardNumber { get; set; } = "";

        [Required]
        public string CardExpiry { get; set; } = "";

        // The course makes this an int. A security code is a run of digits, not
        // a number: 042 is a real code and an int turns it into 42.
        [Required]
        public string CardSecurityCode { get; set; } = "";

        // Both set by the server. Total comes from the database prices and
        // AuthCode from the payment run, so neither is read off the request.
        [BindNever]
        public decimal Total { get; set; }

        [BindNever]
        public string? AuthCode { get; set; }
    }

    public class CartLine
    {
        [BindNever]
        public long CartLineId { get; set; }

        [Required]
        public long MovieId { get; set; }

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1")]
        public int Quantity { get; set; }
    }
}
