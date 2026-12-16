namespace DVDMovie.Server.Models.BindingTargets
{
    // A half-filled checkout, parked in the session so a reload does not lose
    // it. Never stored in a table.
    //
    // The course keeps the card security code here too. This does not. A code
    // is the one thing a store is not allowed to hold on to after the payment,
    // and a shopper who reloads is asked for it again, which is what every real
    // checkout does.
    public class CheckoutState
    {
        public string? Name { get; set; }
        public string? Address { get; set; }
        public string? CardNumber { get; set; }
        public string? CardExpiry { get; set; }
    }
}
