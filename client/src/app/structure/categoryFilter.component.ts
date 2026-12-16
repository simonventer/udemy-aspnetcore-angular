import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Repository } from '../models/repository';

@Component({
    selector: 'category-filter',
    templateUrl: 'categoryFilter.component.html'
})

export class CategoryFilterComponent{
    public romanceCategory = "romance";
    constructor(private repo: Repository, private router: Router) { }

    // The All Categories button passes null. Filter.category is an optional
    // string, so null becomes undefined and the filter drops out of the URL.
    // The filter sits above the outlet, so picking a category from the detail
    // view goes back to the list rather than filtering a page you cannot see.
    setCategory(category: string | null){
        this.repo.filter.category = category ?? undefined;
        this.repo.getMovies();
        this.router.navigate(['/table']);
    }
}
