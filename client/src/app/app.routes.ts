import { Routes } from '@angular/router';
import { MovieSelectionComponent } from './store/movieSelection.component';
import { CartDetailComponent } from './store/cartDetail.component';

export const routes: Routes = [
    { path: 'cart', component: CartDetailComponent },
    { path: 'store', component: MovieSelectionComponent },
    { path: '', component: MovieSelectionComponent },
];
