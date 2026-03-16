import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  Topic = 'Interpolation';

  isAdmin = signal(true);
  count = signal(0);
  price = signal(100);
  isloggedIn = signal(true);

  increment() {
    this.count.update((c) => c + 1);
  }

  decrement() {
    this.count.update((c) => c - 1);
  }

  login() {
    this.isloggedIn.set(true);
  }

  logout() {
    this.isloggedIn.set(false);
  }
}