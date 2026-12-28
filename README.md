<img src="assets/icon.svg" width="64" height="64" alt="">

# EventHub

EventHub is a small Angular application that presents the activities of a student association (workshops, talks, meetups, competitions). Visitors can browse the events, filter them by category, open an event to see its details and manage a selection of favorites.

The project is client-side only: the events are defined in TypeScript, with no API, database or authentication.

## Screenshots

**Event list with two favorites**

![Event list](docs/screenshots/event-list.png)

**Event details**

![Event details](docs/screenshots/event-details.png)

**Mobile layout**

<img src="docs/screenshots/mobile.png" width="300" alt="Event list on a phone">

## Versions used

| Tool        | Version |
| ----------- | ------- |
| Angular     | 21.2.28 |
| Angular CLI | 21.2.34 |
| TypeScript  | 5.9.3   |
| Vitest      | 4.1.12  |
| Node.js     | 24.18.1 |
| npm         | 11.16.0 |

## Installation and run

```bash
npm install
npm start
```

Then open <http://localhost:4200/>.

| Command                     | Purpose                         |
| --------------------------- | ------------------------------- |
| `npm start`                 | Development server (`ng serve`) |
| `npm run build`             | Production build in `dist/`     |
| `npm test -- --watch=false` | Run the unit tests once         |

## Component structure

```text
src/app
├── app.*                     Root component: header and <router-outlet>
├── app.routes.ts             Routes
├── components
│   ├── header
│   └── event-card
├── pages
│   ├── event-list
│   ├── event-details
│   ├── about                 Lazy loaded
│   └── not-found
├── data/events.ts            The 8 events
├── models/event-item.ts      EventItem interface and categories
└── services/favorites.ts     Signal holding the favorite ids
```

- **Header** displays the application title and the navigation menu, and highlights the active page.
- **EventList** holds the list of events and the selected category in signals, and displays the matching cards. It is the parent of `EventCard`: it updates the favorites and their counter when a card reports a click.
- **EventCard** receives one event through `input()` and displays its summary. It notifies its parent through `output()` when the favorites button is clicked.
- **EventDetails** reads the `id` from the route and displays the matching event, or a message if that id does not exist.
- **NotFound** is displayed for any unknown URL and links back to the events.
- **About** presents the application. It is only downloaded on the first visit to `/about`.

The event array is in its own file because both `EventList` and `EventDetails` read it. The favorites signal is in a service because `EventList` is destroyed when the user opens another page, which would otherwise clear the selection. Favorites are not saved after a page reload.

## Routes

| URL           | Page                                      |
| ------------- | ----------------------------------------- |
| `/`           | Redirects to `/events`                    |
| `/events`     | EventList                                 |
| `/events/:id` | EventDetails                              |
| `/about`      | About, lazy loaded with `loadComponent()` |
| `**`          | NotFound                                  |

## Features completed

- Event list with `@for` / `track` and a "No events available" message with `@empty`
- Cards formatted with the `date`, `currency` and `uppercase` pipes
- Favorites with a counter and a distinct button state
- Category filter stored in a signal
- Details page with a message for a non-existent id
- Menu with active link, page not found and lazy loaded About page
- Responsive layout for desktop and mobile
- Unit tests for the data, components and routing

## Test checklist

| Case             | How to check                                   | Expected result                                          |
| ---------------- | ---------------------------------------------- | -------------------------------------------------------- |
| Initial display  | Open `/`                                       | Redirected to `/events`, 8 cards, 0 favorites            |
| Filter           | Click "Workshop"                               | Only the 2 workshops are displayed                       |
| Empty list       | Click "Sport" (no sport event is planned)      | "No events available"                                    |
| Favorites        | Add, then remove an event                      | The button state and the counter change                  |
| Details          | Click "View details"                           | The matching event is displayed                          |
| Non-existent id  | Open `/events/999`                             | "Event not found"                                        |
| Active link      | Switch between Events and About                | The current page is highlighted                          |
| Unknown URL      | Open `/unknown`                                | "Page not found"                                         |
| Loading `/about` | Network tab open, click "About" from `/events` | A JavaScript chunk is downloaded on the first visit only |
