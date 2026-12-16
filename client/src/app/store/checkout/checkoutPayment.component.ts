import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';

@Component({
    templateUrl: 'checkoutPayment.component.html',
    imports: [FormsModule, RouterLink]
})

export class CheckoutPaymentComponent {
    protected readonly order = inject(Order);
}
