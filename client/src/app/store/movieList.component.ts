import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';
import { RatingsComponent } from './ratings.component';

@Component({
    selector: 'store-movie-list',
    templateUrl: 'movieList.component.html',
    imports: [CurrencyPipe, RatingsComponent]
})

export class MovieListComponent {
    constructor(private repo: Repository) { }

    // movies is a signal, so it has to be called. repo.movies on its own is
    // the function: never null, and its length is 0, so the list stayed empty.
    get movies(): Movie[] | undefined {
        const all = this.repo.movies();
        if (all === undefined) {
            // Still loading. An empty array would say "no movies found".
            return undefined;
        }

        const perPage = this.repo.pagination.moviesPerPage();
        const pageIndex = (this.repo.pagination.currentPage() - 1) * perPage;

        return all.slice(pageIndex, pageIndex + perPage);
    }

    // The cart does not exist yet. The next lecture adds the service this
    // calls. Until then the button is wired but deliberately does nothing.
    addToCart(movie: Movie): void {
    }
}
