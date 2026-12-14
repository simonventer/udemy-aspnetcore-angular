using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DVDMovie.Server.Models;

namespace DVDMovie.Server.Controllers
{
    [ApiController]
    [Route("api/movies")]
    public class MovieController : ControllerBase
    {
        private DataContext context;
        public MovieController(DataContext ctx){
            context = ctx;
        }

        [HttpGet("{id}")]                   	
    	public Movie GetMovie(long id)
    	{
            //System.Threading.Thread.Sleep(5000); // Simulate a delay for testing purposes
        	Movie result = context.Movies
                .Include(m => m.Studio).ThenInclude(s => s.Movies)
                .Include(m => m.Ratings)
                .FirstOrDefault(p => p.MovieId == id);

            if (result != null)
            {
                if (result.Studio != null)
                {
                    result.Studio.Movies = result.Studio.Movies.Select(s => new Movie {
                        MovieId = s.MovieId,
                        Name = s.Name,
                        Category = s.Category,
                        Description = s.Description,
                        Price = s.Price
                    }); 
                }
                if (result.Ratings != null)
                {
                    foreach (Rating rating in result.Ratings)
                    {
                        rating.Movie = null;
                    }
                }
            }
            return result;
    	}
    }
}
