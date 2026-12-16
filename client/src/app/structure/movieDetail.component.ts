import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';

@Component({
    selector: 'movie-detail',
    templateUrl: 'movieDetail.component.html',
    imports: [CurrencyPipe, RouterLink]
})

export class MovieDetailComponent {
    constructor(private repo: Repository, route: ActivatedRoute) {
        // paramMap, not snapshot. Angular reuses this component when only the
        // id changes, so the snapshot would keep the first movie on screen.
        route.paramMap.subscribe(params => {
            const raw = params.get('id');
            const id = Number(raw);
            if (raw !== null && Number.isInteger(id)) {
                this.repo.getMovie(id);
            }
        });
    }

    // movie is a signal, so it has to be called. Undefined until the response
    // lands, which is the @else branch the template draws as a skeleton.
    get movie(): Movie | undefined {
        return this.repo.movie();
    }
}
