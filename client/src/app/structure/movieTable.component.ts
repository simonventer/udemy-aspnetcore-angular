import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';

@Component({
    selector: 'movie-table',
    templateUrl: './movieTable.component.html',
    imports: [CurrencyPipe]
})

export class MovieTableComponent {
    constructor(private repo: Repository) { }

    // movies is a signal, so it has to be called. Undefined until the first
    // response lands, which is the @else branch the template draws as a skeleton.
    get movies(): Movie[] | undefined {
        return this.repo.movies();
    }

    // movieId is optional on Movie, so a row built client side can arrive
    // without one. Nothing to fetch in that case.
    selectMovie(id: number | undefined): void {
        if (id === undefined) {
            return;
        }
        this.repo.getMovie(id);
    }
}
