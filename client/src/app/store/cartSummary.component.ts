import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../models/cart.model';

@Component({
    selector: 'store-cartsummary',
    templateUrl: 'cartSummary.component.html',
    imports: [CurrencyPipe, RouterLink]
})

export class CartSummaryComponent {
    // The course injects Cart through the constructor. inject() is the current
    // form and reads the same way, so the template below keeps calling cart.
    protected readonly cart = inject(Cart);
}
