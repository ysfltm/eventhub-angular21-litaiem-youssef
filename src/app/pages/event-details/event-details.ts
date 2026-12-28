import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EVENTS } from '../../data/events';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  /** Bound to the :id route parameter by withComponentInputBinding(). */
  readonly id = input.required<string>();

  protected readonly event = computed(() => EVENTS.find((event) => String(event.id) === this.id()));
}
