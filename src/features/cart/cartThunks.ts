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
    gameId: Game['id'],
    editionId: GameEdition['id'],
  ): AppThunk<AddToCartResult> =>
  (dispatch, getState) => {
    const existingItem = getState().cart.items.find(
      (item) => item.id === gameId,
    );

    if (existingItem?.editionId === editionId) {
      return 'unchanged';
    }

    dispatch(addItem({ id: gameId, editionId }));

    return existingItem ? 'updated' : 'added';
  };
