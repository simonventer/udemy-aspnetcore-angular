import { Movie } from "./movie.model";
import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Filter } from './configClasses.repository';

const moviesUrl = '/api/movies';

@Injectable({ providedIn: 'root' })

export class Repository {

	// A signal, not a plain property. This app has no zone.js, so Angular only
	// re-renders when a signal it reads is set.
	public readonly movie = signal<Movie | undefined>(undefined);
	public readonly movies = signal<Movie[] | undefined>(undefined);
	private filterObject = new Filter(); 

	constructor(private http: HttpClient) {
		this.filter.category = "drama";
		this.filter.related = true;
		this.getMovies(true);
	}

	getMovie(id: number) {
		this.http.get<Movie>(moviesUrl + '/' + id)
			.subscribe({
				next: result => this.movie.set(result),
				error: error => console.error(error)
			});
	}

	getMovies(related = false) {
		// Always start with ?related, so every filter below can safely append &.
		let url = `${moviesUrl}?related=${related}`;
		if (this.filter.category){
			url += `&category=${this.filter.category}`;
		}
		if (this.filter.search){
			url += `&search=${this.filter.search}`;
		}

		this.http.get<Movie[]>(url)
			.subscribe({
				next: result => this.movies.set(result),
				error: error => console.error(error)
			});
	}

	get filter(): Filter {
		return this.filterObject;
	}
}
