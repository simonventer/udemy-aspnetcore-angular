import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Cart } from './cart.model';
import { Repository } from './repository';

// A half-filled checkout as it travels to and from /api/session/checkout. The
// server binds the same names in Models/BindingTargets/CheckoutState.cs.
//
// The security code is not on it. A store may not keep one after the payment,
// so a shopper who reloads is asked for it again.
export interface CheckoutState {
    name: string | null;
    address: string | null;
    cardNumber: string | null;
    cardExpiry: string | null;
}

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

    // Same shape as Cart: nothing is saved until the stored checkout has come
    // back, and ready settles when it has, so the route guards do not read an
    // empty form a moment before the real one arrives.
    private restored = false;
    private resolveReady!: () => void;
    readonly ready = new Promise<void>(resolve => { this.resolveReady = resolve; });

    constructor() {
        this.repo.getSessionData<CheckoutState | null>('checkout')
            .subscribe({
                next: state => {
                    if (state) {
                        this.name.set(state.name ?? '');
                        this.address.set(state.address ?? '');
                        this.payment.cardNumber.set(state.cardNumber ?? '');
                        this.payment.cardExpiry.set(state.cardExpiry ?? '');
                    }
                    this.restored = true;
                    this.resolveReady();
                },
                error: error => {
                    console.error(error);
                    this.restored = true;
                    this.resolveReady();
                }
            });

        // The course hooks the router's NavigationStart event and saves when the
        // URL starts with /checkout. That misses anything typed and not
        // navigated away from, and fires on navigations that changed nothing.
        // An effect saves when the fields change, which is the actual trigger.
        effect(() => {
            // Read the signals before the guard, or the first run tracks nothing
            // and the effect never runs again.
            const state: CheckoutState = {
                name: this.name(),
                address: this.address(),
                cardNumber: this.payment.cardNumber(),
                cardExpiry: this.payment.cardExpiry()
            };

            if (!this.restored) {
                return;
            }
            this.repo.storeSessionData('checkout', state);
        });
    }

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
