using Microsoft.AspNetCore.Mvc;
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
        	return context.Movies.FirstOrDefault(p => p.MovieId == id);
    	}
    }
}
