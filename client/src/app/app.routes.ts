import { Routes } from '@angular/router';
import { MovieSelectionComponent } from './store/movieSelection.component';
import { CartDetailComponent } from './store/cartDetail.component';
import { CheckoutDetailsComponent } from './store/checkout/checkoutDetails.component';
import { CheckoutPaymentComponent } from './store/checkout/checkoutPayment.component';
import { CheckoutSummaryComponent } from './store/checkout/checkoutSummary.component';
import { OrderConfirmationComponent } from './store/checkout/orderConfirmation.component';
import {
    cartNotEmpty, detailsEntered, paymentEntered, orderSubmitted
} from './store/checkout/checkout.guards';
import { AdminComponent } from './admin/admin.component';
import { OverviewComponent } from './admin/overview.component';
import { MovieAdminComponent } from './admin/movieAdmin.component';
import { OrderAdminComponent } from './admin/orderAdmin.component';

// The guards stack: each step asks for everything the steps before it needed,
// so landing on step3 with an empty cart lands on /cart and not on a summary
// of nothing.
export const routes: Routes = [
    // The admin's children render into the outlet inside AdminComponent, not
    // the one in App. The shell stays on screen while they change.
    {
        path: 'admin', component: AdminComponent,
        children: [
            { path: 'movies', component: MovieAdminComponent },
            { path: 'orders', component: OrderAdminComponent },
            { path: 'overview', component: OverviewComponent },
            { path: '', component: OverviewComponent }
        ]
    },
    {
        path: 'checkout/step1', component: CheckoutDetailsComponent,
        canActivate: [cartNotEmpty]
    },
    {
        path: 'checkout/step2', component: CheckoutPaymentComponent,
        canActivate: [cartNotEmpty, detailsEntered]
    },
    {
        path: 'checkout/step3', component: CheckoutSummaryComponent,
        canActivate: [cartNotEmpty, detailsEntered, paymentEntered]
    },
    {
        path: 'checkout/confirmation', component: OrderConfirmationComponent,
        canActivate: [orderSubmitted]
    },
    // The course points /checkout at the step 1 component. A redirect leaves
    // one URL per step, so Back from step 2 goes somewhere that exists.
    { path: 'checkout', redirectTo: 'checkout/step1', pathMatch: 'full' },
    { path: 'cart', component: CartDetailComponent },
    { path: 'store', component: MovieSelectionComponent },
    { path: '', component: MovieSelectionComponent },
];
