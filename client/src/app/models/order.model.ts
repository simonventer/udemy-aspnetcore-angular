import { Injectable, computed, inject, signal } from '@angular/core';
import { Cart } from './cart.model';
import { Repository } from './repository';

// What the checkout sends for one line. The server binds the same two names in
// Models/Order.cs. Price is not on it on purpose: the server prices the order
// from its own data, so a changed price in the browser buys nothing.
export interface CartLine {
    movieId: number;
    quantity: number;
}

// What the server sends back once the order is placed.
export interface OrderConfirmation {
    orderId: number;
    authCode: string;
    amount: number;
}

// An order as GET /api/orders returns it. Not the Order service below: that one
// is the checkout being filled in, this one is a record already saved. The
// course uses a single type for both and the fields never line up.
export interface StoredOrder {
    orderId: number;
    name: string;
    address: string;
    shipped: boolean;
    payment: { total: number, authCode: string };
    movies: CartLine[];
}

export class Payment {
    readonly cardNumber = signal('');
    readonly cardExpiry = signal('');
    readonly cardSecurityCode = signal('');

    clear(): void {
        this.cardNumber.set('');
        this.cardExpiry.set('');
        this.cardSecurityCode.set('');
    }
}

// The course registers this in model.module.ts. Standalone apps have no module,
// so it is root-provided, which is what gives every checkout step the same one.
@Injectable({ providedIn: 'root' })
export class Order {
    private readonly repo = inject(Repository);
    readonly cart = inject(Cart);

    readonly name = signal('');
    readonly address = signal('');
    readonly payment = new Payment();

    // Each checkout step checks these before it will show itself, so a shopper
    // cannot land on step 3 by typing the URL.
    readonly submitted = signal(false);
    readonly confirmation = signal<OrderConfirmation | undefined>(undefined);

    readonly movies = computed<CartLine[]>(() =>
        this.cart.selections().map(sel => ({
            movieId: sel.movieId,
            quantity: sel.quantity()
        })));

    // Leaves submitted alone. The course clears it here, and clear() runs when
    // the order comes back, which is while the confirmation page is checking
    // submitted to decide whether it is allowed to show. submit() owns it.
    clear(): void {
        this.name.set('');
        this.address.set('');
        this.payment.clear();
        this.cart.clear();
    }

    submit(): void {
        this.submitted.set(true);
        this.confirmation.set(undefined);
        this.repo.createOrder(this);
    }
}
