import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Repository } from './models/repository';
import { Movie } from './models/movie.model';
import { Studio } from './models/studio.model';
import { CategoryFilterComponent } from './structure/categoryFilter.component';
import { MovieDetailComponent } from './structure/movieDetail.component';
import { MovieTableComponent } from './structure/movieTable.component';

@Component({
  // Standalone components are not global. A child used in app.html has to be
  // listed here, or its tag is just an unknown element.
  imports: [RouterOutlet, CategoryFilterComponent, MovieTableComponent, MovieDetailComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Web Development with ASP.NET Core and Angular');

  constructor(private repo: Repository) {}

  get movie(): Movie | undefined {
    return this.repo.movie();
  }
  
  get movies(): Movie[] | undefined {
    return this.repo.movies();
  }

  createMovie() {
    // movies is a signal, so it has to be called before it can be indexed.
    const studio = this.repo.movies()?.[0]?.studio;
    this.repo.createMovie(new Movie(0, "bit.ly/2D8C6ha", "X-Men Final Chapter",
    "Drama", "After the re-emergence of the world's first mutant, " +
    "the world-destroyer Apocalypse, the X-Men must unite to defeat his " +
    "extinction level plan.", 49.99, studio));
  }
  createMovieAndStudio() {
    let s = new Studio(0, "SkyTaylor Films", "Brooklyn", "NY");
    let m = new Movie(0, "bit.ly/2D7Vtqo", "Chef", "Romance",
      "A head chef quits his restaurant job and buys a food truck", 100, s);
    this.repo.createMovieAndStudio(m, s);
  }

  replaceMovie() {
    // movies is a signal, so it has to be called before it can be indexed.
    const m = this.repo.movies()?.[0];
    if (!m) {
      return;
    }
    m.name = "Modified Movie";
    m.category = "Modified Category";
    this.repo.replaceMovie(m);
  }

  replaceStudio() {
    let s = new Studio(3, "Modified Studio", "New York", "NY");
    this.repo.replaceStudio(s);
  }

  updateMovie() {
    let changes = new Map<string, any>();
    changes.set("name", "Green Hornet");
    changes.set("studio", null);
    this.repo.updateMovie(1, changes);
  }

  deleteMovie() {
    this.repo.deleteMovie(1);
  }
  
  deleteStudio() {
    this.repo.deleteStudio(2);
  }
}
