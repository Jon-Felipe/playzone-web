import type { Game, GameGenre, GameGenreId } from '../types/game';

export const gameGenres: GameGenre[] = [
  {
    id: 'action-rpg',
    slug: 'action-rpg',
    name: 'Action RPG',
    description:
      'Real-time combat, character progression, and story-driven exploration.',
    accentColor: '#8b5cf6',
  },
  {
    id: 'adventure',
    slug: 'adventure',
    name: 'Adventure',
    description:
      'Immersive worlds, exploration, discovery, and narrative choices.',
    accentColor: '#3b82f6',
  },
  {
    id: 'racing',
    slug: 'racing',
    name: 'Racing',
    description:
      'High-speed competition across streets, tracks, and open roads.',
    accentColor: '#f59e0b',
  },
  {
    id: 'shooter',
    slug: 'shooter',
    name: 'Shooter',
    description:
      'Precision combat and action from first- or third-person perspectives.',
    accentColor: '#ef4444',
  },
  {
    id: 'simulation',
    slug: 'simulation',
    name: 'Simulation',
    description:
      'Detailed systems that recreate real or imagined activities.',
    accentColor: '#10b981',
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
  game: Pick<Game, 'genreIds'>,
): GameGenre[] {
  return game.genreIds.map(getGenreById);
}

export function getGameLabels(game: Pick<Game, 'genreIds' | 'tags'>): string[] {
  return [...getGameGenres(game).map((genre) => genre.name), ...game.tags];
}
