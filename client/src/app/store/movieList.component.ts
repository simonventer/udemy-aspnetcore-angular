import { Component } from '@angular/core';
import { Repository } from '../models/repository';
import { Movie } from '../models/movie.model';

//Decorator that marks a class as an Angular component and provides configuration metadata that determines how the component should be processed, instantiated, and used at runtime.
@Component({
    selector: 'store-movie-list',
    templateUrl: 'movieList.component.html'
})

export class MovieListComponent {
    constructor(private repo: Repository) { }

    get Movies(): Movie[] | undefined {
        return this.repo.movies();
    }
}