import { EventItem } from '../models/event-item';

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2026-11-15',
    place: 'Campus',
    price: 0,
    imageUrl: 'assets/typescript.jpg',
    description: 'Introduction to TypeScript',
  },
  {
    id: 2,
    title: 'Angular Signals in Practice',
    category: 'Workshop',
    date: '2027-01-21',
    place: 'Computer Lab 2',
    price: 15,
    imageUrl: 'assets/signals.jpg',
    description:
      'Build a small application step by step with signal(), computed(), input() and output(). Bring your own laptop.',
  },
  {
    id: 3,
    title: 'Careers in Web Development',
    category: 'Talk',
    date: '2027-02-04',
    place: 'Main Auditorium',
    price: 0,
    imageUrl: 'assets/careers.jpg',
    description:
      'Developers talk about their first jobs, their daily work and what they look for in a junior profile. Questions are welcome.',
  },
  {
    id: 4,
    title: 'Designing Accessible Interfaces',
    category: 'Talk',
    date: '2027-02-18',
    place: 'Lecture Hall B',
    price: 5,
    imageUrl: 'assets/accessibility.jpg',
    description:
      'Contrast, keyboard navigation and semantic HTML: the habits that make a website usable by everyone.',
  },
  {
    id: 5,
    title: 'Student Tech Meetup',
    category: 'Meetup',
    date: '2027-03-03',
    place: 'Student Union Café',
    price: 0,
    imageUrl: 'assets/meetup.jpg',
    description:
      'An informal evening to meet other students, show a side project and find teammates for the next one.',
  },
  {
    id: 6,
    title: 'Board Games Evening',
    category: 'Meetup',
    date: '2027-03-12',
    place: 'Common Room',
    price: 3.5,
    imageUrl: 'assets/board-games.jpg',
    description: 'Strategy, party and cooperative games for all levels. Snacks are included.',
  },
  {
    id: 7,
    title: 'Campus Hackathon',
    category: 'Competition',
    date: '2027-04-10',
    place: 'Innovation Center',
    price: 10,
    imageUrl: 'assets/hackathon.jpg',
    description:
      'Teams of two to four have 24 hours to design, build and present a prototype. Meals are included.',
  },
  {
    id: 8,
    title: 'Algorithm Challenge',
    category: 'Competition',
    date: '2027-04-22',
    place: 'Computer Lab 1',
    price: 0,
    imageUrl: 'assets/algorithms.jpg',
    description: 'Ten problems, two hours, one leaderboard. Any programming language is accepted.',
  },
];
