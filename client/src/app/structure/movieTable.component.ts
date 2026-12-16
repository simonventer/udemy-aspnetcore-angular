import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';
import { Router } from '@angular/router';

@Component({
    selector: 'movie-table',
    templateUrl: './movieTable.component.html',
    imports: [CurrencyPipe]
})

export class MovieTableComponent {
    constructor(private repo: Repository, private router: Router) { }

    // movies is a signal, so it has to be called. Undefined until the first
    // response lands, which is the @else branch the template draws as a skeleton.
    get movies(): Movie[] | undefined {
        return this.repo.movies();
    }

    // movieId is optional on Movie, so a row built client side can arrive
    // without one. Nothing to navigate to in that case.
    // The detail view fetches the movie from the id in the URL, so this does
    // not call getMovie as well.
    selectMovie(id: number | undefined): void {
        if (id === undefined) {
            return;
        }
        this.router.navigate(['/detail', id]);
    }
}
