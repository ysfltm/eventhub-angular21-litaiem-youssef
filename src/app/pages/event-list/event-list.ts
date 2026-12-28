import { Component, computed, inject, signal } from '@angular/core';

import { EventCard } from '../../components/event-card/event-card';
import { EVENTS } from '../../data/events';
import { EVENT_CATEGORIES, EventCategory, EventItem } from '../../models/event-item';
import { Favorites } from '../../services/favorites';

type CategoryFilter = 'All' | EventCategory;

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  readonly events = signal<EventItem[]>(EVENTS);
  readonly selectedCategory = signal<CategoryFilter>('All');
  readonly favoriteIds = inject(Favorites).ids;

  protected readonly categories: CategoryFilter[] = ['All', ...EVENT_CATEGORIES];

  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'All'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  protected readonly favoriteCount = computed(() => this.favoriteIds().length);

  protected toggleFavorite(id: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
