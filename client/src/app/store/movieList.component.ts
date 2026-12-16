import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';

@Component({
    selector: 'store-movie-list',
    templateUrl: 'movieList.component.html',
    imports: [CurrencyPipe]
})

export class MovieListComponent {
    constructor(private repo: Repository) { }

    // movies is a signal, so it has to be called. Undefined until the first
    // response lands, which is the @else branch the template draws.
    get movies(): Movie[] | undefined {
        return this.repo.movies();
    }

    // The cart does not exist yet. The next lecture adds the service this
    // calls. Until then the button is wired but deliberately does nothing.
    addToCart(movie: Movie): void {
    }
}
