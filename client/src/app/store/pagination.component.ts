import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';

@Component({
    selector: 'store-pagination',
    templateUrl: 'pagination.component.html',
    imports: [NgClass]
})

export class PaginationComponent {
    constructor(private repo: Repository) { }

    get current(): number {
        return this.repo.pagination.currentPage();
    }

    // movies is a signal, so it has to be called. repo.movies on its own is
    // the function, whose length is 0, so there was never more than one page.
    get pages(): number[] {
        const all = this.repo.movies();
        if (all === undefined) {
            return [];
        }

        const pageCount = Math.ceil(all.length / this.repo.pagination.moviesPerPage());
        return Array(pageCount).fill(0).map((x, i) => i + 1);
    }

    changePage(newPage: number): void {
        this.repo.pagination.currentPage.set(newPage);
    }

    // Tailwind has no .active. Both states are bound, so only one colour class
    // is ever present: equal specificity otherwise falls back to source order.
    readonly selectedClasses = 'border-blue-600 bg-blue-600 text-white';
    readonly unselectedClasses =
        'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 ' +
        'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
}