import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventDetails } from './event-details';

describe('EventDetails', () => {
  async function render(id: string) {
    TestBed.configureTestingModule({ imports: [EventDetails], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(EventDetails);
    fixture.componentRef.setInput('id', id);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should show all the information of the event', async () => {
    const element = await render('1');
    expect(element.querySelector('h1')?.textContent).toBe('TypeScript Workshop');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('assets/typescript.jpg');
    for (const text of [
      'WORKSHOP',
      'Introduction to TypeScript',
      'Sunday, November 15, 2026',
      'Campus',
      'Free',
    ]) {
      expect(element.textContent).toContain(text);
    }
  });

  it.each(['999', 'abc', '1abc'])('should show a message for the id "%s"', async (id) => {
    const element = await render(id);
    expect(element.querySelector('h1')?.textContent).toBe('Event not found');
    expect(element.textContent).toContain(id);
    expect(element.querySelector('article')).toBeNull();
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/events');
  });
});
