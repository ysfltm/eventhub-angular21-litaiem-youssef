export const EVENT_CATEGORIES = ['Workshop', 'Talk', 'Meetup', 'Competition', 'Sport'] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

/** Named EventItem to avoid clashing with the DOM's global Event type. */
export interface EventItem {
  id: number;
  title: string;
  category: EventCategory;
  /** ISO date, e.g. 2026-11-15 */
  date: string;
  place: string;
  /** Price in euros; 0 means the event is free. */
  price: number;
  imageUrl: string;
  description: string;
}
