import { Component, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('fudoshin-web');

  constructor() {
    inject(ViewportScroller).setOffset(() => {
      const alto = document.querySelector('header')?.getBoundingClientRect().height ?? 80;
      return [0, alto + 16];
    });
  }
}