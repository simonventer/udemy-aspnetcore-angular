import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Repository } from '../models/repository';
import { StoredOrder } from '../models/order.model';

@Component({
    templateUrl: 'orderAdmin.component.html',
    imports: [CurrencyPipe]
})

export class OrderAdminComponent {
    private readonly repo = inject(Repository);

    get orders(): StoredOrder[] {
        return this.repo.orders();
    }

    // The course prints movies.length, which is the number of lines. Three
    // copies of one movie is one line, and the column then reads 1.
    itemCount(order: StoredOrder): number {
        return order.movies.reduce((total, line) => total + line.quantity, 0);
    }

    // shipOrder refetches the list, so the row redraws itself. There is no
    // local flag to keep in step with the server.
    markShipped(order: StoredOrder): void {
        this.repo.shipOrder(order.orderId);
    }
}
