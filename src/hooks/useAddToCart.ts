import { toast } from 'react-toastify';

import { useAppDispatch, useAppSelector } from '../app/hooks';
import type { Game, GameEdition } from '../types/game';
import { getGamePricing } from '../extras/helpers';
import { addItem } from '../features/cart/cartSlice';

function useAddToCart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  return (game: Game, selectedEdition?: GameEdition) => {
    const { editionId, price } = getGamePricing(game);
    const edition = selectedEdition ?? game.editions.find(
      (item) => item.id === editionId,
    );
    const nextEditionId = edition?.id ?? editionId;
    const existingItem = items.find((item) => item.id === game.id);

    if (existingItem?.editionId === nextEditionId) {
      toast.info(`${game.title} is already in your cart`);
      return;
    }

    dispatch(
      addItem({
        id: game.id,
        title: game.title,
        editionId: nextEditionId,
        price: edition?.price ?? price,
      }),
    );

    const editionLabel = edition ? ` (${edition.name})` : '';
    toast.success(
      existingItem
        ? `${game.title} edition updated${editionLabel}`
        : `${game.title}${editionLabel} added to cart`,
    );
  };
}

export default useAddToCart;
