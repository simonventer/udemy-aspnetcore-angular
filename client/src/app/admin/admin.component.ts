import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Repository } from '../models/repository';

@Component({
    templateUrl: 'admin.component.html',
    // RouterOutlet is here as well as in App. This one is the child outlet the
    // three admin pages render into.
    imports: [NgClass, RouterOutlet, RouterLink, RouterLinkActive]
})

export class AdminComponent {
    constructor(private repo: Repository) {
        // The store leaves its category and search behind. The admin shows
        // every movie, so the filter is cleared on the way in.
        this.repo.filter.reset();
        this.repo.filter.related = true;
        this.repo.getMovies();
        // Studios fill the editor's dropdown, orders fill the overview count.
        // Neither is fetched by the store, so the admin asks for both.
        this.repo.getStudios();
        this.repo.getOrders();
    }

    // Both states are bound, so only one colour class is ever on the element.
    // routerLinkActive adds its classes to the ones already there, which leaves
    // two backgrounds at equal specificity and lets source order decide. Same
    // trap as the category filter in Section 4.
    readonly selectedClasses = 'border-blue-600 bg-blue-600 text-white';
    readonly unselectedClasses =
        'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 ' +
        'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
}
