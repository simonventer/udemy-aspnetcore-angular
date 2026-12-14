import { CurrencyPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Repository } from './models/repository';
import { Movie } from './models/movie.model';

@Component({
  imports: [RouterOutlet, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Web Development with ASP.NET Core and Angular');

  constructor(private repo: Repository) {}

  get movie(): Movie | undefined {
    return this.repo.movie();
  }
  
  get movies(): Movie[] | undefined {
    return this.repo.movies();
  }
}
