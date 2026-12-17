import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';
import { getOrderTotals } from '../../extras/helpers';
import type { Game, GameEdition } from '../../types/game';
import type { CartItem } from './cartSlice';

export interface CartLine {
  item: CartItem;
  game: Game;
  edition: GameEdition;
}

const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartLines = createSelector([selectCartItems], (items) =>
  items.map((item): CartLine => ({
    item,
    game: item.game,
    edition: item.edition,
  })),
);

export const selectCartCount = (state: RootState) =>
  selectCartLines(state).length;

export const selectOrderTotals = createSelector([selectCartLines], (lines) =>
  getOrderTotals(lines),
);
