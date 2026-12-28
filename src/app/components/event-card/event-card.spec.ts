import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventItem } from '../../models/event-item';
import { EventCard } from './event-card';

const event: EventItem = {
  id: 42,
  title: 'TypeScript Workshop',
  category: 'Workshop',
  date: '2026-11-15',
  place: 'Campus',
  price: 12.5,
  imageUrl: 'assets/typescript.jpg',
  description: 'Introduction to TypeScript',
};

describe('EventCard', () => {
  let fixture: ComponentFixture<EventCard>;
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [EventCard], providers: [provideRouter([])] });
    fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', event);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should show the formatted event', () => {
    expect(element.querySelector('h2')?.textContent).toBe('TypeScript Workshop');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('assets/typescript.jpg');
    expect(element.querySelector('time')?.textContent).toBe('Nov 15, 2026');
    expect(element.querySelector('.price')?.textContent?.trim()).toBe('€12.50');
    expect(element.querySelector('.category')?.textContent).toBe('WORKSHOP');
  });

  it('should show "Free" when the price is 0', async () => {
    fixture.componentRef.setInput('event', { ...event, price: 0 });
    await fixture.whenStable();
    expect(element.querySelector('.price')?.textContent?.trim()).toBe('Free');
  });

  it('should emit the event id when the favorite button is clicked', () => {
    const emitted: number[] = [];
    fixture.componentInstance.favoriteToggle.subscribe((id) => emitted.push(id));
    element.querySelector<HTMLButtonElement>('.favorite')!.click();
    expect(emitted).toEqual([42]);
  });

  it('should show a different button state for a favorite', async () => {
    const button = element.querySelector('.favorite')!;
    expect(button.textContent).toContain('Add to favorites');
    expect(button.classList).not.toContain('active');

    fixture.componentRef.setInput('isFavorite', true);
    await fixture.whenStable();
    expect(button.textContent).toContain('Remove from favorites');
    expect(button.classList).toContain('active');
  });

  it('should link to the details page', () => {
    expect(element.querySelector('.details')?.getAttribute('href')).toBe('/events/42');
  });
});
