import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';

@Component({
    templateUrl: 'checkoutDetails.component.html',
    imports: [FormsModule, RouterLink]
})

export class CheckoutDetailsComponent {
    // The course checks here that the cart is not empty and redirects if it is.
    // That check is a route guard now, in app.routes.ts, so a step cannot be
    // reached by typing its URL and the component has nothing to do about it.
    protected readonly order = inject(Order);
}
