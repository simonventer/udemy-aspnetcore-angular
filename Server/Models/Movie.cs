namespace DVDMovie.Server.Models{
    public class Movie
    {
        public long MovieId { get; set; }
        public string Image {get; set;}
        public string Name {get; set;}
        public string Category {get; set;}
        public string Description {get; set;}
        public decimal Price {get; set;}

        // Nullable on purpose. When this was a required relationship, setting it
        // to null through PATCH made the movie an orphan, and EF deletes orphans.
        public Studio? Studio {get; set;}
        public List<Rating> Ratings {get; set;}
    }
}