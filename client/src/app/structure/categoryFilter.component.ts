import { Component } from '@angular/core';
import { Repository } from '../models/repository';

@Component({
    selector: 'category-filter',
    templateUrl: 'categoryFilter.component.html'
})

export class CategoryFilterComponent{
    public romanceCategory = "romance";
    constructor(private repo: Repository) { }

    // The All Categories button passes null. Filter.category is an optional
    // string, so null becomes undefined and the filter drops out of the URL.
    setCategory(category: string | null){
        this.repo.filter.category = category ?? undefined;
        this.repo.getMovies();
    }
}