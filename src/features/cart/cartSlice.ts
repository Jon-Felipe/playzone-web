import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// extras
import type { Game, GameEdition } from '../../types/game';

export interface CartItem {
  id: Game['id'];
  title: Game['title'];
  editionId: GameEdition['id'];
  quantity: number;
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
      const existingItem = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.editionId === action.payload.editionId,
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
        return;
      }

      state.items.push(action.payload);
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
