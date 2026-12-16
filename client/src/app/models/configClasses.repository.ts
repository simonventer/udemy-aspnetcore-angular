import { signal } from '@angular/core';

export class Filter {
    category?: string;
    search?: string;
    related?: boolean = false;
    reset(){
        this.category = this.search = undefined;
        this.related = false;
    }
}

// Signals, not plain fields. The page buttons and the movie list are separate
// components. A plain field moved the highlight but left the list on page one,
// because a click only refreshes the component that handled it.
export class Pagination {
    readonly moviesPerPage = signal(4);
    readonly currentPage = signal(1);
}