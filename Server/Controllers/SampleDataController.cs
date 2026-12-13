using Microsoft.AspNetCore.Mvc;
using DVDMovie.Server.Models; 

namespace DVDMovie.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SampleDataController : ControllerBase
    {
        private DataContext context;
        public SampleDataController(DataContext ctx){
            context = ctx;
        }

        [HttpGet("[action]")]                   	
    	public Movie GetMovie()
    	{
        	return context.Movies.OrderBy(p => p.MovieId).FirstOrDefault();
    	}
    }
}
