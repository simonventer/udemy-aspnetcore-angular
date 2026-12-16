using System.Text.Json;
using DVDMovie.Server.Models;
using DVDMovie.Server.Models.BindingTargets;
using Microsoft.AspNetCore.Mvc;

namespace DVDMovie.Server.Controllers
{
    [Route("/api/session")]
    public class SessionValuesController : ControllerBase
    {
        // JsonSerializerOptions.Web is the same set MVC uses for the rest of the
        // API: camelCase names, and case-insensitive when reading. Serializing
        // with the plain default would write MovieId, and the browser reads
        // movieId, so every restored line would come back blank.
        private static readonly JsonSerializerOptions JsonOptions = JsonSerializerOptions.Web;

        [HttpGet("cart")]
        public IActionResult GetCart()
        {
            // The value is already JSON. Returning it through Ok() would encode
            // it a second time and hand the browser a string of a string.
            // "null" is valid JSON, and Angular turns it into null.
            return Content(HttpContext.Session.GetString("cart") ?? "null", "application/json");
        }

        [HttpPost("cart")]
        public void StoreCart([FromBody] MovieSelection[] movies)
        {
            HttpContext.Session.SetString("cart", JsonSerializer.Serialize(movies, JsonOptions));
        }

        [HttpGet("checkout")]
        public IActionResult GetCheckout()
        {
            return Content(HttpContext.Session.GetString("checkout") ?? "null", "application/json");
        }

        [HttpPost("checkout")]
        public void StoreCheckout([FromBody] CheckoutState data)
        {
            HttpContext.Session.SetString("checkout", JsonSerializer.Serialize(data, JsonOptions));
        }
    }
}
