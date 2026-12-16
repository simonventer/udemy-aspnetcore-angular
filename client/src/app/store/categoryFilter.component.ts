import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { Repository } from '../models/repository';

@Component({
    selector: 'store-category-filter',
    templateUrl: 'categoryFilter.component.html',
    imports: [NgClass]
})

export class CategoryFilterComponent {
    // Tailwind scans .ts files too, so these names still reach the stylesheet.
    // They have to be whole words: a name built by joining strings is invisible
    // to the scanner and its rule is never generated.
    readonly selectedClasses = 'border-blue-600 bg-blue-600 text-white';
    readonly unselectedClasses =
        'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 ' +
        'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';

    constructor(private repo: Repository) { }

    // categories is a signal, so it has to be called. Undefined until the
    // first response lands, which is the @if the template guards with.
    get categories(): string[] | undefined {
        return this.repo.categories();
    }

    get currentCategory(): string | undefined {
        return this.repo.filter.category;
    }

    // null is the All Categories button, selected when no filter is set.
    isSelected(category: string | null): boolean {
        return (this.currentCategory ?? null) === category;
    }

    // The All Categories button passes null. Filter.category is an optional
    // string, so null becomes undefined and the filter drops out of the URL.
    setCurrentCategory(newCategory: string | null): void {
        this.repo.filter.category = newCategory ?? undefined;
        this.repo.getMovies();
    }
}
