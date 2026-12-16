namespace DVDMovie.Server.Models
{
    // The shape the browser sends to and reads back from /api/session/cart.
    // Not an entity: the cart lives in the session, never in a table.
    //
    // The course writes these properties in camelCase to match the JSON. It does
    // not have to. ASP.NET Core's JSON settings already camelCase the names both
    // ways, so PascalCase here still reads movieId and quantity on the wire.
    public class MovieSelection
    {
        public long MovieId { get; set; }
        public string Name { get; set; } = "";
        public decimal Price { get; set; }
        public int Quantity { get; set; }
    }
}
