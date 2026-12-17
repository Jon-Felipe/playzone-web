import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';
import type { Game, GameEdition } from '../../types/game';
import { addItem } from './cartSlice';

export type AddToCartResult = 'added' | 'updated' | 'unchanged';

type AppThunk<ReturnType> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  UnknownAction
>;

export const addGameToCart =
  (
    game: Game,
    edition: GameEdition,
  ): AppThunk<AddToCartResult> =>
  (dispatch, getState) => {
    const existingItem = getState().cart.items.find(
      (item) => item.id === game.id,
    );

    if (existingItem?.editionId === edition.id) {
      return 'unchanged';
    }

    dispatch(
      addItem({
        id: game.id,
        editionId: edition.id,
        game,
        edition,
      }),
    );

    return existingItem ? 'updated' : 'added';
  };
