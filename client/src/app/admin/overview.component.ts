import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Repository } from '../models/repository';

@Component({
    templateUrl: 'overview.component.html',
    imports: [RouterLink]
})

export class OverviewComponent {
    private readonly repo = inject(Repository);

    // movies is a signal and starts undefined, so a count read before the
    // first response lands is 0 rather than a crash on length.
    readonly movieCount = computed(() => this.repo.movies()?.length ?? 0);
    readonly orderCount = computed(() => this.repo.orders().length);

    // Nothing is shipped until an order exists, so this is 0 on a clean
    // database rather than undefined.
    readonly unshippedCount = computed(() =>
        this.repo.orders().filter(order => !order.shipped).length);
}
