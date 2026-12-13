import { Movie } from "./movie.model";
import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';

const moviesUrl = '/api/movies';

@Injectable({ providedIn: 'root' })

export class Repository {

	// A signal, not a plain property. This app has no zone.js, so Angular only
	// re-renders when a signal it reads is set.
	public readonly movie = signal<Movie | undefined>(undefined);

	constructor(private http: HttpClient) {
		this.getMovie(3);
	}

	getMovie(id: number) {
		this.http.get<Movie>(moviesUrl + '/' + id)
			.subscribe({
				next: result => this.movie.set(result),
				error: error => console.error(error)
			});
	}
}
