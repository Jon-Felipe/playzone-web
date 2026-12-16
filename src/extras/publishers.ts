import type { Game, Publisher, PublisherId } from '../types/game';

export const gamePublishers: Publisher[] = [
  {
    id: 'nova-forge',
    slug: 'nova-forge',
    name: 'Nova Forge',
    description:
      'An independent publisher bringing ambitious science-fiction worlds and unforgettable stories to players.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85',
    location: 'Reykjavík, Iceland',
    tags: ['Sci-Fi', 'Open World', 'Story Rich'],
    accentColor: '#6366f1',
    foundedYear: 2012,
  },
  {
    id: 'northstar-games',
    slug: 'northstar-games',
    name: 'Northstar Games',
    description:
      'A story-first publisher known for expansive fantasy adventures and deeply strategic experiences.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    location: 'Edinburgh, Scotland',
    tags: ['Fantasy', 'Action RPG', 'Strategy'],
    accentColor: '#3b82f6',
    foundedYear: 2008,
  },
  {
    id: 'vela-interactive',
    slug: 'vela-interactive',
    name: 'Vela Interactive',
    description:
      'Creators and curators of exploratory games that blend surprising worlds with accessible systems.',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85',
    location: 'Montreal, Canada',
    tags: ['Adventure', 'Exploration', 'Simulation'],
    accentColor: '#06b6d4',
    foundedYear: 2016,
  },
  {
    id: 'black-ridge-publishing',
    slug: 'black-ridge-publishing',
    name: 'Black Ridge Publishing',
    description:
      'A publisher focused on atmospheric action, tactical combat, and premium immersive experiences.',
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85',
    location: 'Seattle, United States',
    tags: ['Tactical', 'Shooter', 'Atmospheric'],
    accentColor: '#ef4444',
    foundedYear: 2010,
  },
  {
    id: 'turbo-works',
    slug: 'turbo-works',
    name: 'Turbo Works',
    description:
      'A specialist publisher delivering high-speed racing, motorsport simulation, and competitive games.',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85',
    location: 'Tokyo, Japan',
    tags: ['Racing', 'Simulation', 'Competitive'],
    accentColor: '#f59e0b',
    foundedYear: 2014,
  },
  {
    id: 'emberline-studios',
    slug: 'emberline-studios',
    name: 'Emberline Studios',
    description:
      'An independent publisher championing inventive indie teams, expressive worlds, and memorable new ideas.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    location: 'Melbourne, Australia',
    tags: ['Indie', 'Narrative', 'Experimental'],
    accentColor: '#f97316',
    foundedYear: 2019,
  },
];

const publishersById = new Map(
  gamePublishers.map((publisher) => [publisher.id, publisher]),
);

export function getPublisherById(id: PublisherId): Publisher {
  const publisher = publishersById.get(id);

  if (!publisher) {
    throw new Error(`Unknown game publisher: ${id}`);
  }

  return publisher;
}

export function getGamePublisher(
  game: Pick<Game, 'publisherId'>,
): Publisher | undefined {
  return publishersById.get(game.publisherId);
}
