import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';

@Component({
    templateUrl: 'checkoutSummary.component.html',
    imports: [CurrencyPipe, RouterLink]
})

export class CheckoutSummaryComponent {
    private readonly router = inject(Router);
    protected readonly order = inject(Order);

    submitOrder(): void {
        this.order.submit();
        // Navigates straight away. The confirmation page shows "Submitting
        // order..." until the server answers.
        this.router.navigateByUrl('/checkout/confirmation');
    }
}
