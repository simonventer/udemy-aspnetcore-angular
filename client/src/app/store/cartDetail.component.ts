import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart, MovieSelection } from '../models/cart.model';

@Component({
    templateUrl: 'cartDetail.component.html',
    imports: [CurrencyPipe, RouterLink]
})

export class CartDetailComponent {
    protected readonly cart = inject(Cart);

    // The course binds the quantity box with [(ngModel)]. That writes straight
    // to the field and skips the signal, so the totals never move. The template
    // sends the typed value here instead.
    setQuantity(selection: MovieSelection, value: number | string): void {
        const quantity = Number(value);
        if (Number.isNaN(quantity)) {
            return;
        }
        this.cart.updateQuantity(selection.movieId, quantity);
    }
}
