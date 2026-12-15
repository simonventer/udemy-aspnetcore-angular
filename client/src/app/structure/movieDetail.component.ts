import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';

@Component({
    selector: 'movie-detail',
    templateUrl: 'movieDetail.component.html',
    imports: [CurrencyPipe]
})

export class MovieDetailComponent {
    constructor(private repo: Repository) { }

    // movie is a signal, so it has to be called. Undefined until a row is
    // picked, which is the @else branch the template draws as a prompt.
    get movie(): Movie | undefined {
        return this.repo.movie();
    }
}
