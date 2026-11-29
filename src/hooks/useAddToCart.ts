import { toast } from 'react-toastify';

import { useAppDispatch } from '../app/hooks';
import type { Game, GameEdition } from '../types/game';
import { getGamePricing } from '../extras/helpers';
import { addItem } from '../features/cart/cartSlice';

function useAddToCart() {
  const dispatch = useAppDispatch();

  return (game: Game, selectedEdition?: GameEdition) => {
    const { editionId, price } = getGamePricing(game);
    const edition = selectedEdition ?? game.editions.find(
      (item) => item.id === editionId,
    );

    dispatch(
      addItem({
        id: game.id,
        title: game.title,
        editionId: edition?.id ?? editionId,
        quantity: 1,
        price: edition?.price ?? price,
      }),
    );

    toast.success(
      `${game.title}${edition ? ` (${edition.name})` : ''} added to cart`,
    );
  };
}

export default useAddToCart;
