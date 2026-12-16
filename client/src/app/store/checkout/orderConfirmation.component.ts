import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';

@Component({
    templateUrl: 'orderConfirmation.component.html',
    imports: [CurrencyPipe, RouterLink]
})

export class OrderConfirmationComponent {
    protected readonly order = inject(Order);
}
