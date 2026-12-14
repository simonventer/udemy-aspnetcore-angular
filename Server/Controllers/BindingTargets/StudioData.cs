using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using DVDMovie.Server.Models;

namespace DVDMovie.Server.Controllers.BindingTargets
{
    public class StudioData
    {
        [Required]
        public string Name { get; set; }
        [Required]
        public string City { get; set; }
        [Required]
        [StringLength(2, MinimumLength = 2)]
        public string State { get; set; }
        // Built from the fields above, never bound from the request.
        [ValidateNever]
        public Studio Studio => new Studio
        {
            Name = Name,
            City = City,
            State = State
        };
    }
}
