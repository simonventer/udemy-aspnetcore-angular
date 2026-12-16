import { Routes } from '@angular/router';
import { MovieTableComponent } from './structure/movieTable.component';
import { MovieDetailComponent } from './structure/movieDetail.component';

export const routes: Routes = [
    { path: 'table', component: MovieTableComponent },
    // The id is part of the URL, so a reload or a pasted link still lands on
    // the same movie. Without it the detail view only works on a fresh click.
    { path: 'detail/:id', component: MovieDetailComponent },
    { path: '', redirectTo: '/table', pathMatch: 'full' },
    { path: '**', redirectTo: '/table' },
];
