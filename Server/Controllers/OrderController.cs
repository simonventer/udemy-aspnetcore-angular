using DVDMovie.Server.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DVDMovie.Server.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrderController : ControllerBase
    {
        private DataContext context;
        public OrderController(DataContext ctx)
        {
            context = ctx;
        }

        [HttpGet]
        public IEnumerable<Order> GetOrders()
        {
            // The stored number is already four digits, and the security code
            // has no column at all, so nothing here is hiding a secret. The
            // stars are presentation: callers expect a masked card number.
            //
            // AsNoTracking matters: adding stars to a tracked entity would write
            // them back on the next SaveChanges.
            List<Order> orders = context.Orders
                .AsNoTracking()
                .Include(o => o.Movies)
                .Include(o => o.Payment)
                .ToList();

            foreach (Order order in orders)
            {
                order.Payment.CardNumber = MaskCardNumber(order.Payment.CardNumber);
            }
            return orders;
        }

        // Takes the four digits that were kept and reads them back as a card.
        private static string MaskCardNumber(string lastFourDigits)
        {
            return "****" + lastFourDigits;
        }

        // The only place a card number is cut down. Everything shorter than four
        // digits is kept as it is, so a short test value does not become empty.
        private static string LastFourDigits(string cardNumber)
        {
            return cardNumber.Length <= 4 ? cardNumber : cardNumber[^4..];
        }

        [HttpPost("{id}")]
        public IActionResult MarkShipped(long id)
        {
            Order? order = context.Orders.Find(id);
            if (order == null)
            {
                return NotFound();
            }
            order.Shipped = true;
            context.SaveChanges();
            return Ok();
        }

        [HttpPost]
        public IActionResult CreateOrder([FromBody] Order order)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            if (!order.Movies.Any())
            {
                return BadRequest("An order needs at least one movie");
            }

            order.OrderId = 0;
            order.Shipped = false;

            // A caller can send any movie id it likes. An id that is not in the
            // database would price at nothing, so the order is rejected rather
            // than sold at a discount.
            decimal? total = GetPrice(order.Movies);
            if (total == null)
            {
                return BadRequest("The order refers to a movie that does not exist");
            }

            order.Payment.Total = total.Value;
            ProcessPayment(order.Payment);
            if (order.Payment.AuthCode == null)
            {
                return BadRequest("Payment rejected");
            }

            // After the payment and before the save. The security code has no
            // column, and the card number is cut to four digits here, so the
            // row that lands cannot be used to charge anyone.
            order.Payment.CardNumber = LastFourDigits(order.Payment.CardNumber);

            context.Add(order);
            context.SaveChanges();
            return Ok(new
            {
                orderId = order.OrderId,
                authCode = order.Payment.AuthCode,
                amount = order.Payment.Total
            });
        }

        // The price always comes from the database, never from the request. The
        // course writes this as one query with a lines.First() inside the Select,
        // which EF cannot translate. The quantities are worked out in memory and
        // only the prices are fetched.
        private decimal? GetPrice(IEnumerable<CartLine> lines)
        {
            Dictionary<long, int> quantities = lines
                .GroupBy(l => l.MovieId)
                .ToDictionary(g => g.Key, g => g.Sum(l => l.Quantity));

            var prices = context.Movies
                .Where(m => quantities.Keys.Contains(m.MovieId))
                .Select(m => new { m.MovieId, m.Price })
                .ToList();

            if (prices.Count != quantities.Count)
            {
                return null;
            }
            return prices.Sum(m => m.Price * quantities[m.MovieId]);
        }

        private void ProcessPayment(Payment payment)
        {
            // Integrate a real payment system here. Everything is approved.
            payment.AuthCode = "12345";
        }
    }
}
