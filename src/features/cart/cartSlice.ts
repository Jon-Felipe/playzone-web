import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// extras
import type { Game, GameEdition } from '../../types/game';

export interface CartItem {
  id: Game['id'];
  editionId: GameEdition['id'];
  game: Game;
  edition: GameEdition;
}

type CartItemId = Pick<CartItem, 'id' | 'editionId'>;

interface CartState {
  items: CartItem[];
  cartStep: number;
}

export const GUEST_CART_STORAGE_KEY = 'playzone-guest-cart';

function loadInitialState(): CartState {
  const storedCart = localStorage.getItem(GUEST_CART_STORAGE_KEY);

  if (!storedCart) return { items: [], cartStep: 0 };

  try {
    const parsed: unknown = JSON.parse(storedCart);

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'items' in parsed &&
      Array.isArray(parsed.items) &&
      'cartStep' in parsed &&
      typeof parsed.cartStep === 'number'
    ) {
      return {
        items: parsed.items as CartItem[],
        cartStep: parsed.cartStep,
      };
    }
  } catch {
    localStorage.removeItem(GUEST_CART_STORAGE_KEY);
  }

  return { items: [], cartStep: 0 };
}

const initialState: CartState = loadInitialState();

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
