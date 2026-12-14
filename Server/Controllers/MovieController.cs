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
            System.Threading.Thread.Sleep(5000); // Simulate a delay for testing purposes
        	Movie result = context.Movies
                .Include(m => m.Studio)
                .Include(m => m.Ratings)
                .FirstOrDefault(p => p.MovieId == id);

            if (result != null)
            {
                if (result.Studio != null)
                {
                    result.Studio.Movies = null; // Prevent circular reference
                }
                if (result.Ratings != null)
                {
                    foreach (Rating rating in result.Ratings)
                    {
                        rating.Movie = null; // Prevent circular reference
                    }
                }
            }
            return result;
    	}
    }
}
