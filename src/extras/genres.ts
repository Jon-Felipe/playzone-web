import type { Game, GameGenre, GameGenreId } from '../types/game';

export const gameGenres: GameGenre[] = [
  {
    id: 'action-rpg',
    slug: 'action-rpg',
    name: 'Action RPG',
    description:
      'Real-time combat, character progression, and story-driven exploration.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    icon: 'swords',
    accentColor: '#8b5cf6',
  },
  {
    id: 'adventure',
    slug: 'adventure',
    name: 'Adventure',
    description:
      'Immersive worlds, exploration, discovery, and narrative choices.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    icon: 'compass',
    accentColor: '#3b82f6',
  },
  {
    id: 'racing',
    slug: 'racing',
    name: 'Racing',
    description:
      'High-speed competition across streets, tracks, and open roads.',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85',
    icon: 'flag',
    accentColor: '#f59e0b',
  },
  {
    id: 'shooter',
    slug: 'shooter',
    name: 'Shooter',
    description:
      'Precision combat and action from first- or third-person perspectives.',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85',
    icon: 'target',
    accentColor: '#ef4444',
  },
  {
    id: 'simulation',
    slug: 'simulation',
    name: 'Simulation',
    description:
      'Detailed systems that recreate real or imagined activities.',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=85',
    icon: 'simulation',
    accentColor: '#10b981',
  },
  {
    id: 'strategy',
    slug: 'strategy',
    name: 'Strategy',
    description:
      'Plan, command, and outthink every opponent across tactical challenges.',
    image:
      'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=85',
    icon: 'grid',
    accentColor: '#06b6d4',
  },
];

const genresById = new Map(gameGenres.map((genre) => [genre.id, genre]));

export function getGenreById(id: GameGenreId): GameGenre {
  const genre = genresById.get(id);

  if (!genre) {
    throw new Error(`Unknown game genre: ${id}`);
  }

  return genre;
}

export function getGameGenres(
  game: Pick<Game, 'genreIds' | 'genreNames'>,
): GameGenre[] {
  return game.genreIds.flatMap((id, index) => {
    const genre = genresById.get(id);
    return genre
      ? [genre]
      : game.genreNames?.[index]
        ? [
            {
              id,
              slug: id,
              name: game.genreNames[index],
              description: '',
              image: '',
              icon: 'grid' as const,
            },
          ]
        : [];
  });
}

export function getGameLabels(game: Pick<Game, 'genreIds' | 'tags'>): string[] {
  return [...getGameGenres(game).map((genre) => genre.name), ...game.tags];
}
