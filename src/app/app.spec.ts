import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  async function open(url: string) {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl(url);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      router,
      element,
      heading: () => element.querySelector('h1')?.textContent,
      activeLinks: () =>
        Array.from(element.querySelectorAll('nav a.active'), (link) => link.textContent),
    };
  }

  it('should redirect the empty URL to /events', async () => {
    const { router, heading } = await open('/');
    expect(router.url).toBe('/events');
    expect(heading()).toBe('Events');
  });

  it('should show the details of the event in the URL', async () => {
    const { heading, activeLinks } = await open('/events/2');
    expect(heading()).toBe('Angular Signals in Practice');
    expect(activeLinks()).toEqual(['Events']);
  });

  it('should show a message for a non-existent event id', async () => {
    const { heading } = await open('/events/999');
    expect(heading()).toBe('Event not found');
  });

  it('should lazy load the About page and highlight its link', async () => {
    const aboutRoute = routes.find((route) => route.path === 'about');
    expect(aboutRoute?.loadComponent).toBeTypeOf('function');
    expect(aboutRoute?.component).toBeUndefined();

    const { heading, activeLinks } = await open('/about');
    expect(heading()).toBe('About EventHub');
    expect(activeLinks()).toEqual(['About']);
  });

  it('should show the not found page for an unknown URL', async () => {
    const { router, heading, activeLinks } = await open('/unknown/page');
    expect(router.url).toBe('/unknown/page');
    expect(heading()).toBe('Page not found');
    expect(activeLinks()).toEqual([]);
  });

  it('should keep favorites when leaving the list and coming back', async () => {
    const { fixture, router, element } = await open('/events');
    element.querySelector<HTMLButtonElement>('.favorite')!.click();
    await router.navigateByUrl('/events/1');
    await router.navigateByUrl('/events');
    await fixture.whenStable();
    expect(element.querySelector('.favorite-count')?.textContent).toContain('Favorites: 1');
    expect(element.querySelectorAll('.favorite.active').length).toBe(1);
  });
});
