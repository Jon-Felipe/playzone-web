import { useAppSelector } from '../app/hooks';
import type { Game } from '../types/game';

function useCartItem(gameId: Game['id']) {
  return useAppSelector((state) =>
    state.cart.items.find((item) => item.id === gameId),
  );
}

export default useCartItem;
