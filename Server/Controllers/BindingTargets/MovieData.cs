using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using DVDMovie.Server.Models;

namespace DVDMovie.Server.Controllers.BindingTargets
{
    public class MovieData
    {
        // Each property reads and writes straight through to Movie. PATCH needs
        // that: the patch document targets these names, and the writes have to
        // land on the Movie instance the controller is tracking.
        [Required]
        public string? Image { get => Movie.Image; set => Movie.Image = value!; }
        [Required]
        public string? Name { get => Movie.Name; set => Movie.Name = value!; }
        [Required]
        public string? Category { get => Movie.Category; set => Movie.Category = value!; }
        [Required]
        public string? Description { get => Movie.Description; set => Movie.Description = value!; }
        [Range(1, int.MaxValue, ErrorMessage = "Price must be at least 1")]
        public decimal Price { get => Movie.Price; set => Movie.Price = value; }

        public long? Studio
        {
            get => Movie.Studio?.StudioId;
            set
            {
                if (!value.HasValue || value.Value == 0)
                {
                    Movie.Studio = null!;
                }
                else
                {
                    Movie.Studio ??= new Studio();
                    Movie.Studio.StudioId = value.Value;
                }
            }
        }

        // Never bound from the request body. Without this the validator walks
        // into it and requires every property on Movie and Studio.
        [ValidateNever]
        public Movie Movie { get; set; } = new Movie();
    }
}
