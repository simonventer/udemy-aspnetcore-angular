using Microsoft.AspNetCore.Mvc;
// The course uses Microsoft.AspNetCore.JsonPatch, which is the Newtonsoft one and
// would pull Newtonsoft into the whole pipeline. This is the System.Text.Json
// version, so the rest of the app keeps serialising the way it already does.
using Microsoft.AspNetCore.JsonPatch.SystemTextJson;
using Microsoft.EntityFrameworkCore;
using DVDMovie.Server.Models;
using DVDMovie.Server.Controllers.BindingTargets;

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

        [HttpGet]
        // Nullable, so they stay optional. A non-nullable string parameter is
        // treated as required and a missing one is a 400.
        public IActionResult GetMovies(string? category, string? search, bool related = false, bool metadata = false)
        {
            IQueryable<Movie> query = context.Movies;
            if (!string.IsNullOrEmpty(category))
            {
                string catLower = category.ToLower();
                query = query.Where(m => m.Category.ToLower().Contains(catLower));
            }
            if (!string.IsNullOrEmpty(search))
            {
                string searchLower = search.ToLower();
                query = query.Where(m => m.Name.ToLower().Contains(searchLower) || m.Description.ToLower().Contains(searchLower));
            }

            if (related)
            {
                query = query.Include(m => m.Studio).Include(m => m.Ratings);
                List<Movie> data = query.ToList();
                data.ForEach(m =>
                {
                    if (m.Studio != null)
                    {
                        m.Studio.Movies = null;
                    }
                    if (m.Ratings != null)
                    {
                        m.Ratings.ForEach(r => r.Movie = null);
                    }
                });
                return metadata ? CreateMetadata(data) : Ok(data);
            }
            else
            {
                return metadata ? CreateMetadata(query) : Ok(query);
            }
        }
        // The category list comes from every movie, not from the filtered query.
        // Filtering it would remove the buttons needed to get back.
        private IActionResult CreateMetadata(IEnumerable<Movie> movies)
        {
            return Ok(new
            {
                data = movies,
                categories = context.Movies.Select(m => m.Category)
                    .Distinct().OrderBy(c => c).ToList()
            });
        }

        [HttpPost]
        public IActionResult CreateMovie([FromBody] MovieData mdata)
        {
            if (ModelState.IsValid)
            {
                Movie m = mdata.Movie;
                if (m.Studio != null && m.Studio.StudioId != 0)
                {
                    context.Attach(m.Studio);
                }
                context.Add(m);
                context.SaveChanges();
                return Ok(m.MovieId);
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpPut("{id}")]
        public IActionResult ReplaceMovie(int id, [FromBody] MovieData mdata)
        {
            if (ModelState.IsValid)
            {
                Movie m = mdata.Movie;
                m.MovieId = id;
                if (m.Studio != null && m.Studio.StudioId != 0)
                {
                    context.Attach(m.Studio);
                }
                context.Update(m);
                context.SaveChanges();
                return Ok();
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpPatch("{id}")]
        public IActionResult UpdateMovie(long id,
            [FromBody]JsonPatchDocument<MovieData> patch)
        {
            // The course uses First, which throws and returns 500 when the id is
            // not there. A caller asking for a row that does not exist gets 404.
            Movie? movie = context.Movies
            .Include(m => m.Studio)
            .FirstOrDefault(m => m.MovieId == id);
            if (movie == null)
            {
                return NotFound();
            }
            MovieData mdata = new MovieData { Movie = movie };
            // The ModelState overload of ApplyTo belongs to the Newtonsoft package.
            // This version reports each failure through a callback, so the errors
            // are copied into ModelState by hand.
            patch.ApplyTo(mdata, error => ModelState.AddModelError(
                error.Operation?.path ?? string.Empty, error.ErrorMessage));
            if (ModelState.IsValid && TryValidateModel(mdata))
            {
                if (movie.Studio != null && movie.Studio.StudioId != 0)
                {
                    context.Attach(movie.Studio);
                }
                context.SaveChanges();
                // The course returns the movie itself. EF has filled in
                // Studio.Movies by then, so serialising it loops and throws.
                // The other endpoints null the back-reference, but these entities
                // are still tracked and nulling a navigation orphans rows. Return
                // the id instead, the same as CreateMovie does.
                return Ok(movie.MovieId);
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteMovie(long id)
        {
            context.Remove(new Movie { MovieId = id });
            context.SaveChanges();
            return Ok(id);
        }
    }
}
