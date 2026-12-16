using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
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

    // A payment is two things at once: what the shopper sent, and the record
    // kept afterwards. Only the second belongs in the database.
    //
    // Nothing here is allowed to be saved as the browser sent it.
    // OrderController.CreateOrder cuts CardNumber down to its last four digits
    // before the row is added, and the column is four characters wide, so a
    // full number cannot reach it even if someone forgets that line.
    public class Payment
    {
        [BindNever]
        public long PaymentId { get; set; }

        // Bound whole, stored as the last four digits. See CreateOrder.
        [Required]
        public string CardNumber { get; set; } = "";

        [Required]
        public string CardExpiry { get; set; } = "";

        // [NotMapped] is the point: the payment run needs this, and a store may
        // not keep it once the payment is authorised. There is no column for it,
        // so it cannot be saved by accident.
        //
        // The course makes it an int. A security code is a run of digits, not a
        // number: 042 is a real code and an int turns it into 42.
        [Required]
        [NotMapped]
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
