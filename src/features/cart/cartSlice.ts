import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// extras
import type { Game, GameEdition } from '../../types/game';

export interface CartItem {
  id: Game['id'];
  title: Game['title'];
  editionId: GameEdition['id'];
  price: GameEdition['price'];
}

type CartItemId = Pick<CartItem, 'id' | 'editionId'>;

interface CartState {
  items: CartItem[];
  cartStep: number;
}

const initialState: CartState = {
  items: [],
  cartStep: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existingIndex = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (existingIndex === -1) {
        state.items.push(action.payload);
        return;
      }

      // one copy per game: adding another edition replaces the current one
      state.items[existingIndex] = action.payload;
    },
    removeItem: (state, action: PayloadAction<CartItemId>) => {
      state.items = state.items.filter(
        (item) =>
          item.id !== action.payload.id ||
          item.editionId !== action.payload.editionId,
      );

      if (state.items.length === 0) {
        state.cartStep = 0;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.cartStep = 0;
    },
    completeStep: (state, action: PayloadAction<number>) => {
      state.cartStep = Math.max(state.cartStep, action.payload);
    },
  },
});

export const { addItem, removeItem, clearCart, completeStep } =
  cartSlice.actions;
export default cartSlice.reducer;
