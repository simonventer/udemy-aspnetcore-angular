import { Movie } from "./movie.model";
import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
// Type-only. Order injects Repository, so importing it for real would make the
// two modules load each other and one of them would be undefined at runtime.
import type { Order, OrderConfirmation, StoredOrder } from './order.model';
import { Filter, Pagination } from './configClasses.repository';
import { Studio } from './studio.model';

const moviesUrl = '/api/movies';
const studiosUrl = '/api/studios';
const ordersUrl = '/api/orders';

// The shape CreateMetadata returns on the server. Keep the names in step with
// the anonymous object in MovieController.CreateMetadata.
interface MovieMetadata {
	data: Movie[];
	categories: string[];
}

@Injectable({ providedIn: 'root' })
export class Repository {

	// Signals, not plain properties. This app has no zone.js, so Angular only
	// re-renders when a signal it reads is set.
	public readonly movie = signal<Movie | undefined>(undefined);
	public readonly movies = signal<Movie[] | undefined>(undefined);
	public readonly studios = signal<Studio[] | undefined>(undefined);
	public readonly categories = signal<string[] | undefined>(undefined);
	public readonly orders = signal<StoredOrder[]>([]);

	private filterObject = new Filter();
	private paginationObject = new Pagination();

	constructor(private http: HttpClient) {
		//this.filter.category = "drama";
		this.filter.related = true;
		this.getMovies();
	}

	getMovie(id: number) {
		this.http.get<Movie>(moviesUrl + '/' + id)
			.subscribe({
				next: result => this.movie.set(result),
				error: error => console.error(error)
			});
	}

	getMovies(related = this.filter.related ?? false) {
		// Always start with ?related, so every filter below can safely append &.
		let url = `${moviesUrl}?related=${related}`;
		if (this.filter.category) {
			url += `&category=${this.filter.category}`;
		}
		if (this.filter.search) {
			url += `&search=${this.filter.search}`;
		}

		// metadata=true wraps the movies and adds the category list, so the
		// filter buttons arrive with the data instead of needing a second call.
		url += `&metadata=true`;
		this.http.get<MovieMetadata>(url)
			.subscribe({
				next: result => {
					this.movies.set(result.data);
					this.categories.set(result.categories);
					// A new filter can leave fewer pages than the one you were on.
					this.pagination.currentPage.set(1);
				},
				error: error => console.error(error)
			});
	}

	getStudios() {
		this.http.get<Studio[]>(studiosUrl)
			.subscribe({
				next: result => this.studios.set(result),
				error: error => console.error(error)
			});
	}

	createMovie(mov: Movie) {
		// MovieData binds a key called studio, and it wants the id, not the object.
		let data = {
			image: mov.image,
			name: mov.name,
			category: mov.category,
			description: mov.description,
			price: mov.price,
			studio: mov.studio ? mov.studio.studioId : 0
		};
		this.http.post<number>(moviesUrl, data)
			.subscribe({
				next: () => this.getMovies(),
				error: error => console.error(error)
			});
	}

	replaceMovie(mov: Movie) {
		// MovieData binds a key called studio, and it wants the id, not the object.
		let data = {
			image: mov.image,
			name: mov.name,
			category: mov.category,
			description: mov.description,
			price: mov.price,
			studio: mov.studio ? mov.studio.studioId : 0
		};
		this.http.put<number>(`${moviesUrl}/${mov.movieId}`, data)
			.subscribe({
				next: () => this.getMovies(),
				error: error => console.error(error)
			});
	}

	replaceStudio(stu: Studio) {
		let data = {
			name: stu.name,
			city: stu.city,
			state: stu.state
		};
		this.http.put<number>(`${studiosUrl}/${stu.studioId}`, data)
			.subscribe({
				next: () => this.getMovies(),
				error: error => console.error(error)
			});
	}

	updateMovie(id: number, changes: Map<string, any>) {
		let patch = [] as { op: string, path: string, value: any }[];
		changes.forEach((value, key) => {
			// RFC 6902 paths are slash separated and start at the root.
			const path = key.startsWith('/') ? key : `/${key}`;
			patch.push({ op: 'replace', path: path, value: value });
		});
		// The patch input formatter only accepts this media type. Angular would
		// otherwise send application/json and the request comes back 415.
		this.http.patch(`${moviesUrl}/${id}`, patch, {
			headers: { 'Content-Type': 'application/json-patch+json' }
		})
			.subscribe({
				next: () => this.getMovies(),
				error: error => console.error(error)
			});
	}

	deleteMovie(id: number) {
		this.http.delete(`${moviesUrl}/${id}`)
			.subscribe({
				next: () => this.getMovies(),
				error: error => console.error(error)
			});
	}

	deleteStudio(id: number) {
		this.http.delete(`${studiosUrl}/${id}`)
			.subscribe({
				next: () => {
					this.getMovies();
					this.getStudios();
				},
				error: error => console.error(error)
			});
	}

	createMovieAndStudio(mov: Movie, stu: Studio) {
		let data = {
			name: stu.name,
			city: stu.city,
			state: stu.state
		};
		// The movie needs the new studio's id, so it waits for the studio to save.
		this.http.post<number>(studiosUrl, data)
			.subscribe({
				next: result => {
					stu.studioId = result;
					mov.studio = stu;
					this.createMovie(mov);
				},
				error: error => console.error(error)
			});
	}

	// The session endpoints take whatever the caller hands them, so these two
	// stay untyped here and the caller names the shape it expects.
	storeSessionData(dataType: string, data: unknown) {
		return this.http.post(`/api/session/${dataType}`, data)
			.subscribe({
				next: () => { },
				error: error => console.error(error)
			});
	}

	// Returns the Observable rather than subscribing. The caller has to know
	// when the data landed, because it has to merge it into its own state.
	getSessionData<T>(dataType: string): Observable<T> {
		return this.http.get<T>(`/api/session/${dataType}`);
	}

	getOrders() {
		this.http.get<StoredOrder[]>(ordersUrl)
			.subscribe({
				next: result => this.orders.set(result),
				error: error => console.error(error)
			});
	}

	createOrder(order: Order) {
		// Prices are left out on purpose. The server reads them from its own
		// data, so an edited price in the browser changes nothing.
		this.http.post<OrderConfirmation>(ordersUrl, {
			name: order.name(),
			address: order.address(),
			payment: {
				cardNumber: order.payment.cardNumber(),
				cardExpiry: order.payment.cardExpiry(),
				cardSecurityCode: order.payment.cardSecurityCode()
			},
			movies: order.movies()
		}).subscribe({
			next: result => {
				// The confirmation is read off the order after clear(), so it is
				// set last. clear() empties the cart as well.
				order.clear();
				order.confirmation.set(result);
			},
			error: error => console.error(error)
		});
	}

	shipOrder(orderId: number) {
		this.http.post(`${ordersUrl}/${orderId}`, null)
			.subscribe({
				next: () => this.getOrders(),
				error: error => console.error(error)
			});
	}

	get filter(): Filter {
		return this.filterObject;
	}

	get pagination(): Pagination {
		return this.paginationObject;
	}
}
