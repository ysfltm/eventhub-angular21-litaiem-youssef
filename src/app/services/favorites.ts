import { Injectable, signal } from '@angular/core';

/** Holds the favorites outside EventList so they survive navigation between pages. */
@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
}
