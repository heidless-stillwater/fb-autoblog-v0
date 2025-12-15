import type { Post, Media } from './types';

export const placeholderPosts: Post[] = [
  {
    id: '1',
    title: 'The Intricate Mechanics of Aether-Powered Clocks',
    content: '## A deep dive into the world of aether converters...\n\nIn the heart of our city, where steam and brass meet, the Grand Chronometer ticks away the moments of our lives. Its heart is not of simple springs and cogs, but a complex aetheric converter, humming with captured starlight. This marvel of engineering represents the pinnacle of our craft, a testament to the fusion of artistry and science.',
    heroImage: {
      src: 'https://picsum.photos/seed/steampunk-clock/800/400',
      alt: 'An intricate steampunk clock with glowing tubes',
      aiHint: 'steampunk clock',
    },
    status: 'live',
    createdAt: new Date('2023-10-26T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-26T10:00:00Z').toISOString(),
  },
  {
    id: '2',
    title: 'Adventures in a Self-Propelled Dirigible',
    content: '### Chapter 1: The Lift-off\n\nOur journey began on a crisp autumn morning, the sky a canvas of pale blue and gold. The "Aether-Wing," our magnificent dirigible, strained at its moorings, its silken gas-bag shimmering. With a hiss of steam and a roar from the boiler, we ascended into the great unknown, leaving the familiar cobbled streets far below.',
    heroImage: {
      src: 'https://picsum.photos/seed/steampunk-airship/800/400',
      alt: 'A grand steampunk airship against a cloudy sky',
      aiHint: 'steampunk airship',
    },
    status: 'draft',
    createdAt: new Date('2023-11-15T14:30:00Z').toISOString(),
    updatedAt: new Date('2023-11-15T14:30:00Z').toISOString(),
  },
];

export const placeholderMedia: Media[] = [
  {
    id: 'm1',
    name: 'Aether Clock Diagram.png',
    url: 'https://picsum.photos/seed/steampunk-clock/400/400',
    type: 'image',
    size: 120450,
    uploadedAt: new Date('2023-10-26T10:00:00Z').toISOString(),
  },
  {
    id: 'm2',
    name: 'Dirigible Blueprint.jpg',
    url: 'https://picsum.photos/seed/steampunk-airship/400/400',
    type: 'image',
    size: 250680,
    uploadedAt: new Date('2023-11-15T14:30:00Z').toISOString(),
  },
  {
    id: 'm3',
    name: 'Cogsworth Assembly.mp4',
    url: '#',
    type: 'video',
    size: 15024500,
    uploadedAt: new Date('2023-11-10T09:00:00Z').toISOString(),
  },
  {
    id: 'm4',
    name: 'Engine Schematics.pdf',
    url: '#',
    type: 'file',
    size: 540330,
    uploadedAt: new Date('2023-11-01T11:00:00Z').toISOString(),
  },
];
