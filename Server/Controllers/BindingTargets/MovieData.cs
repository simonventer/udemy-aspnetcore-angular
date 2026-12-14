using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using DVDMovie.Server.Models;

namespace DVDMovie.Server.Controllers.BindingTargets
{
    public class MovieData
    {
        [Required]
        public string Image{ get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public string Category { get; set; }
        [Required]
        public string Description { get; set; }
        [Range(1, int.MaxValue, ErrorMessage = "Price must be at least 1")]
        public decimal Price { get; set; }
        public long Studio { get; set; }
        // Built from the fields above, never bound from the request. Without this
        // the validator walks into it and requires every property on Movie and Studio.
        [ValidateNever]
        public Movie Movie => new Movie
        {
            Image = Image,
            Name = Name,
            Category = Category,
            Description = Description,
            Price = Price,
            Studio = Studio == 0 ? null : new Studio { StudioId = Studio }
        };
    }
}
