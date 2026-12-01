import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';
import { dummyGames } from '../../extras/dummy_data';
import { getOrderTotals } from '../../extras/helpers';
import type { Game, GameEdition } from '../../types/game';
import type { CartItem } from './cartSlice';

export interface CartLine {
  item: CartItem;
  game: Game;
  edition: GameEdition;
}

const selectCartItems = (state: RootState) => state.cart.items;

// Items that no longer exist in the catalog are skipped, so the cart
// list, badge and totals always agree.
export const selectCartLines = createSelector([selectCartItems], (items) =>
  items.flatMap((item): CartLine[] => {
    const game = dummyGames.find((currentGame) => currentGame.id === item.id);
    const edition = game?.editions.find(
      (currentEdition) => currentEdition.id === item.editionId,
    );

    return game && edition ? [{ item, game, edition }] : [];
  }),
);

export const selectCartCount = (state: RootState) =>
  selectCartLines(state).length;

export const selectOrderTotals = createSelector([selectCartLines], (lines) =>
  getOrderTotals(lines),
);
