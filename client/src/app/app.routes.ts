import { Routes } from '@angular/router';
import { MovieSelectionComponent } from './store/movieSelection.component';

export const routes: Routes = [
    { path: 'store', component: MovieSelectionComponent },
    { path: '', component: MovieSelectionComponent },
];
