import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie.model';
import { Repository } from '../models/repository';
import { MovieBuffer, MovieEditorComponent } from './movieEditor.component';

@Component({
    templateUrl: 'movieAdmin.component.html',
    imports: [CurrencyPipe, FormsModule, MovieEditorComponent]
})

export class MovieAdminComponent {
    private readonly repo = inject(Repository);

    // Undefined is the table. Anything else is the editor. The course keeps a
    // separate tableMode flag beside the movie being edited, and the two can
    // disagree. One signal cannot.
    readonly editing = signal<MovieBuffer | undefined>(undefined);

    // Delete cannot be undone and the course fires it on one click. The row
    // asks first, and this is the id that asked.
    readonly confirming = signal<number | undefined>(undefined);

    get movies(): Movie[] | undefined {
        return this.repo.movies();
    }

    createMovie(): void {
        this.confirming.set(undefined);
        this.editing.set({
            image: '', name: '', category: '', description: '', price: 0
        });
    }

    // Built from the row, not from a fresh GET. The list is already fetched
    // with related=true, so the studio is on it. The course asks the server
    // again for data it is holding.
    editMovie(movie: Movie): void {
        this.confirming.set(undefined);
        this.editing.set({
            movieId: movie.movieId,
            image: movie.image ?? '',
            name: movie.name ?? '',
            category: movie.category ?? '',
            description: movie.description ?? '',
            price: movie.price ?? 0,
            studioId: movie.studio?.studioId
        });
    }

    cancel(): void {
        this.editing.set(undefined);
    }

    save(): void {
        const buffer = this.editing();
        if (buffer === undefined) {
            return;
        }

        // The repository wants a Studio, and reads its id off it. Undefined
        // studioId means (None), which the server stores as no studio.
        const studio = this.repo.studios()?.find(s => s.studioId === buffer.studioId);
        const movie = new Movie(buffer.movieId, buffer.image, buffer.name,
            buffer.category, buffer.description, buffer.price, studio);

        if (buffer.movieId === undefined) {
            this.repo.createMovie(movie);
        } else {
            this.repo.replaceMovie(movie);
        }
        this.editing.set(undefined);
    }

    askDelete(id: number): void {
        this.confirming.set(id);
    }

    cancelDelete(): void {
        this.confirming.set(undefined);
    }

    deleteMovie(id: number): void {
        this.confirming.set(undefined);
        this.repo.deleteMovie(id);
    }
}
