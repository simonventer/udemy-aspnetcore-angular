import { Component, computed, input } from '@angular/core';
import { Rating } from '../models/rating.model';

@Component({
    selector: 'store-ratings',
    templateUrl: 'ratings.component.html'
})

export class RatingsComponent {
    // A signal input, so the stars redraw when the movie behind them changes.
    readonly ratings = input<Rating[] | undefined>(undefined);

    // Five positions to draw, filled or empty. Plain data, never reassigned.
    readonly positions = [1, 2, 3, 4, 5];

    readonly count = computed(() => this.ratings()?.length ?? 0);

    readonly average = computed(() => {
        const list = this.ratings();
        if (list === undefined || list.length === 0) {
            return 0;
        }
        // stars is optional on Rating, so a missing one counts as zero.
        const total = list.reduce((sum, rating) => sum + (rating.stars ?? 0), 0);
        return total / list.length;
    });

    // Whole stars only. Half a Heroicon is not a shape they ship.
    readonly filled = computed(() => Math.round(this.average()));

    readonly label = computed(() => {
        const count = this.count();
        const word = count === 1 ? 'rating' : 'ratings';
        return `Rated ${this.average().toFixed(1)} out of 5, from ${count} ${word}`;
    });
}
