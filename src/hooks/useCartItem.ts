import type { Game } from '../types/game';
import { useCart } from '../features/cart/useCart';

function useCartItem(gameId: Game['id']) {
  const { lines } = useCart();
  const line = lines.find((item) => item.game.id === gameId);

  return line
    ? { id: line.game.id, editionId: line.edition.id }
    : undefined;
}

export default useCartItem;
