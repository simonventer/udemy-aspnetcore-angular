import { Injectable, computed, signal } from '@angular/core';
import { Movie } from './movie.model';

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
    readonly selections = signal<MovieSelection[]>([]);

    // The course recalculates these by hand in update(). A computed signal does
    // it when something reads it, and never when nothing is looking.
    readonly itemCount = computed(() =>
        this.selections().reduce((total, sel) => total + sel.quantity(), 0));

    readonly totalPrice = computed(() =>
        this.selections().reduce((total, sel) => total + sel.price * sel.quantity(), 0));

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
