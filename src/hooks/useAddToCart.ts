import { toast } from 'react-toastify';

import { useAppDispatch } from '../app/hooks';
import type { Game, GameEdition } from '../types/game';
import { getDefaultEdition } from '../extras/helpers';
import { addGameToCart } from '../features/cart/cartThunks';

function useAddToCart() {
  const dispatch = useAppDispatch();

  return (game: Game, selectedEdition?: GameEdition) => {
    const edition = selectedEdition ?? getDefaultEdition(game);

    if (!edition) {
      toast.error(`${game.title} is not currently available for purchase`);
      return;
    }

    const result = dispatch(addGameToCart(game.id, edition.id));

    if (result === 'unchanged') {
      toast.info(`${game.title} is already in your cart`);
      return;
    }

    toast.success(
      result === 'updated'
        ? `${game.title} edition updated (${edition.name})`
        : `${game.title} (${edition.name}) added to cart`,
    );
  };
}

export default useAddToCart;
