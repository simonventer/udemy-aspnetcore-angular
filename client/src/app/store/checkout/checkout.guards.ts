import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { Cart } from '../../models/cart.model';
import { Order } from '../../models/order.model';

// The course puts these checks in each component's constructor, so a component
// has to know which step it is and where to send a shopper who skipped ahead.
// A guard runs before the component is created and keeps that in one file.
//
// Every guard waits for the cart and the checkout form to come back from the
// server session. On a page reload both are empty for a moment, and a guard
// that read them straight away would send a shopper with a full cart back to
// /cart.
//
// Each guard calls inject() before its first await. After an await the
// injection context is gone and inject() throws, so nothing is injected lazily.

async function allowWhen(
    allowed: () => boolean, fallback: string,
    cart: Cart, order: Order, router: Router): Promise<boolean | UrlTree> {
    await Promise.all([cart.ready, order.ready]);
    return allowed() ? true : router.parseUrl(fallback);
}

export const cartNotEmpty: CanActivateFn = () => {
    const order = inject(Order);
    return allowWhen(() => order.movies().length > 0, '/cart',
        inject(Cart), order, inject(Router));
};

export const detailsEntered: CanActivateFn = () => {
    const order = inject(Order);
    return allowWhen(
        () => order.name().length > 0 && order.address().length > 0,
        '/checkout/step1', inject(Cart), order, inject(Router));
};

export const paymentEntered: CanActivateFn = () => {
    const order = inject(Order);
    const payment = order.payment;
    // The security code is in this check but never in the session, so a reload
    // on step 3 goes back to step 2 to ask for it again. That is the point.
    return allowWhen(
        () => payment.cardNumber().length > 0 && payment.cardExpiry().length > 0
            && payment.cardSecurityCode().length > 0,
        '/checkout/step2', inject(Cart), order, inject(Router));
};

export const orderSubmitted: CanActivateFn = () => {
    const order = inject(Order);
    return allowWhen(() => order.submitted(), '/checkout/step3',
        inject(Cart), order, inject(Router));
};
