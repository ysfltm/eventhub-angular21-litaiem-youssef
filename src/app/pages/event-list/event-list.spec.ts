import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EVENTS } from '../../data/events';
import { EventList } from './event-list';

describe('EventList', () => {
  let fixture: ComponentFixture<EventList>;
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [EventList], providers: [provideRouter([])] });
    fixture = TestBed.createComponent(EventList);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  const cards = () => element.querySelectorAll('app-event-card');
  const counter = () => element.querySelector('.favorite-count')?.textContent;

  async function click(selector: string, text: string) {
    Array.from(element.querySelectorAll<HTMLButtonElement>(selector))
      .find((button) => button.textContent?.includes(text))!
      .click();
    await fixture.whenStable();
  }

  it('should show every event and no favorites at first', () => {
    expect(cards().length).toBe(EVENTS.length);
    expect(counter()).toContain('Favorites: 0');
  });

  it('should show only the events of the selected category', async () => {
    await click('.filters button', 'Talk');
    const expected = EVENTS.filter((event) => event.category === 'Talk').map((e) => e.title);
    const titles = Array.from(cards(), (card) => card.querySelector('h2')?.textContent);
    expect(titles).toEqual(expected);
    expect(element.querySelector('.filters .active')?.textContent?.trim()).toBe('Talk');

    await click('.filters button', 'All');
    expect(cards().length).toBe(EVENTS.length);
  });

  it('should show a message when the selected category has no events', async () => {
    await click('.filters button', 'Sport');
    expect(cards().length).toBe(0);
    expect(element.querySelector('.empty')?.textContent).toBe('No events available');
  });

  it('should show a message when the list is empty', async () => {
    fixture.componentInstance.events.set([]);
    await fixture.whenStable();
    expect(element.querySelector('.empty')?.textContent).toBe('No events available');
  });

  it('should add and remove favorites and update the counter', async () => {
    await click('.favorite', 'Add to favorites');
    await click('.favorite', 'Add to favorites');
    expect(fixture.componentInstance.favoriteIds()).toEqual([1, 2]);
    expect(counter()).toContain('Favorites: 2');

    await click('.favorite', 'Remove from favorites');
    expect(fixture.componentInstance.favoriteIds()).toEqual([2]);
    expect(counter()).toContain('Favorites: 1');
  });

  it('should keep favorites when the filter changes', async () => {
    await click('.favorite', 'Add to favorites');
    await click('.filters button', 'Talk');
    expect(counter()).toContain('Favorites: 1');
    await click('.filters button', 'All');
    expect(element.querySelectorAll('.favorite.active').length).toBe(1);
  });
});
