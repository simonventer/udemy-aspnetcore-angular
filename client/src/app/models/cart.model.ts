import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Movie } from './movie.model';
import { Repository } from './repository';

// One line of the cart as it travels to and from /api/session/cart. The server
// binds the same four names in Models/CartMovieSelection.cs.
export interface StoredSelection {
    movieId: number;
    name: string;
    price: number;
    quantity: number;
}

// One line of the cart. The course keeps quantity in a private field behind a
// setter, so writing to it can call cart.update() and recalculate the totals.
// A signal does that job on its own: the totals below read it, so setting it
// marks them stale and the screen redraws.
export class MovieSelection {
    readonly quantity = signal(1);

    constructor(
        public movieId: number,
        public name: string,
        public price: number,
        quantity = 1) {
        this.quantity.set(quantity);
    }
}

// providedIn: 'root' replaces the course's model.module.ts, which listed Cart in
// an NgModule providers array. Standalone apps have no such module.
@Injectable({ providedIn: 'root' })
export class Cart {
    private readonly repo = inject(Repository);

    readonly selections = signal<MovieSelection[]>([]);

    // The course recalculates these by hand in update(). A computed signal does
    // it when something reads it, and never when nothing is looking.
    readonly itemCount = computed(() =>
        this.selections().reduce((total, sel) => total + sel.quantity(), 0));

    readonly totalPrice = computed(() =>
        this.selections().reduce((total, sel) => total + sel.price * sel.quantity(), 0));

    // Nothing is saved until the stored cart has come back. Without this the
    // effect below fires first, posts an empty array, and wipes the session the
    // request in flight is about to read.
    private restored = false;

    // Resolves once the stored cart has landed, whether it had anything in it
    // or not. The checkout route guards wait on this. Without it, reloading a
    // checkout page reads an empty cart and bounces the shopper back to /cart
    // a moment before their real cart arrives.
    private resolveReady!: () => void;
    readonly ready = new Promise<void>(resolve => { this.resolveReady = resolve; });

    constructor() {
        this.repo.getSessionData<StoredSelection[] | null>('cart')
            .subscribe({
                next: stored => {
                    if (stored) {
                        this.selections.set(stored.map(line => new MovieSelection(
                            line.movieId, line.name, line.price, line.quantity)));
                    }
                    this.restored = true;
                    this.resolveReady();
                },
                error: error => {
                    console.error(error);
                    // Still let the shopper use the cart. It just will not survive
                    // a reload, which beats a cart that cannot be added to.
                    this.restored = true;
                    this.resolveReady();
                }
            });

        // The course saves by hand at the end of update(). An effect saves
        // whenever the cart changes, and cannot be forgotten at a new call site.
        effect(() => {
            // Read the signals before the guard. A guard above them would make
            // the first run track nothing, and the effect would never run again.
            const lines = this.selections().map(sel => ({
                movieId: sel.movieId,
                name: sel.name,
                price: sel.price,
                quantity: sel.quantity()
            }));

            if (!this.restored) {
                return;
            }
            this.repo.storeSessionData('cart', lines);
        });
    }

    addMovie(movie: Movie): void {
        // Movie's fields are all optional, so a half-built one cannot be sold.
        if (movie.movieId === undefined || movie.name === undefined
            || movie.price === undefined) {
            return;
        }

        const existing = this.selections().find(sel => sel.movieId === movie.movieId);
        if (existing) {
            existing.quantity.update(q => q + 1);
            return;
        }

        // A new array, not a push. Setting a signal to the same array it already
        // holds changes nothing, so the list would never redraw.
        this.selections.update(current => [
            ...current,
            new MovieSelection(movie.movieId!, movie.name!, movie.price!)
        ]);
    }

    updateQuantity(movieId: number, quantity: number): void {
        if (quantity > 0) {
            this.selections().find(sel => sel.movieId === movieId)?.quantity.set(quantity);
        } else {
            this.selections.update(current => current.filter(sel => sel.movieId !== movieId));
        }
    }

    clear(): void {
        this.selections.set([]);
    }
}
