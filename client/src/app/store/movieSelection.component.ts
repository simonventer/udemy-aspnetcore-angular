import { Component } from '@angular/core';
import { CartSummaryComponent } from './cartSummary.component';
import { CategoryFilterComponent } from './categoryFilter.component';
import { MovieListComponent } from './movieList.component';
import { PaginationComponent } from './pagination.component';

@Component({
    selector: 'store-movies',
    templateUrl: 'movieSelection.component.html',
    // The course declares these once in store.module.ts. Standalone components
    // have no module, so the parent that uses a tag imports it.
    imports: [CartSummaryComponent, CategoryFilterComponent, MovieListComponent, PaginationComponent]
})

export class MovieSelectionComponent {
}
