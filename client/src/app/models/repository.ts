import { Movie } from "./movie.model";
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Repository {

	public movie?: Movie;

	constructor(http: HttpClient) {
		http
			.get<Movie>('/api/SampleData/GetMovie')
			.subscribe({
				next: result => this.movie = result,
				error: error => console.error(error)
			});
	}
}
