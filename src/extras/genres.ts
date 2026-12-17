import type { Game } from '../types/game';

export function getGameLabels(
  game: Pick<Game, 'genreNames' | 'tags'>,
): string[] {
  return [...(game.genreNames ?? []), ...game.tags];
}
