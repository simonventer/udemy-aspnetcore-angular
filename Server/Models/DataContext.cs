using Microsoft.EntityFrameworkCore;

namespace DVDMovie.Server.Models{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        public DbSet<Movie> Movies { get; set; }
        public DbSet<Studio> Studios { get; set; }
        public DbSet<Rating> Ratings { get; set; }
        public DbSet<Order> Orders { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Movie>()
                .HasMany<Rating>(m => m.Ratings)
                .WithOne(r => r.Movie)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Movie>()
                .HasOne<Studio>(m => m.Studio)
                .WithMany(s => s.Movies)
                .OnDelete(DeleteBehavior.SetNull);

            // Four characters, so the column cannot hold a card number. The
            // truncation in OrderController.CreateOrder is the rule; this is the
            // database refusing to be the place where forgetting it goes unseen.
            modelBuilder.Entity<Payment>()
                .Property(p => p.CardNumber)
                .HasMaxLength(4);
        }
    }
}