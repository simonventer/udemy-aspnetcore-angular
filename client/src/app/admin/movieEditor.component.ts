import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Repository } from '../models/repository';
import { Studio } from '../models/studio.model';

// What the form edits. A plain object, not signals, and on purpose: only this
// component reads these values while they are being typed. The checkout needed
// signals because three separate steps read the same fields.
export interface MovieBuffer {
    // Undefined means a movie that does not exist yet. MovieAdminComponent
    // reads it to decide between POST and PUT.
    movieId?: number;
    image: string;
    name: string;
    category: string;
    description: string;
    price: number;
    studioId?: number;
}

@Component({
    selector: 'admin-movie-editor',
    templateUrl: 'movieEditor.component.html',
    imports: [FormsModule]
})

export class MovieEditorComponent {
    private readonly repo = inject(Repository);

    // The parent owns the buffer and keeps it after this component is gone.
    // required, so a missing binding is a build error rather than a blank form.
    readonly movie = input.required<MovieBuffer>();

    get studios(): Studio[] {
        return this.repo.studios() ?? [];
    }
}
