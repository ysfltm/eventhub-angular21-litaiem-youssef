import { EVENTS } from './events';

describe('EVENTS', () => {
  it('should meet the minimum dataset', () => {
    expect(EVENTS.length).toBeGreaterThanOrEqual(6);
    expect(new Set(EVENTS.map((event) => event.category)).size).toBeGreaterThanOrEqual(3);
    expect(EVENTS.filter((event) => event.price === 0).length).toBeGreaterThanOrEqual(2);
  });

  it('should have unique ids and valid dates', () => {
    expect(new Set(EVENTS.map((event) => event.id)).size).toBe(EVENTS.length);
    expect(EVENTS.every((event) => !Number.isNaN(Date.parse(event.date)))).toBe(true);
  });
});
