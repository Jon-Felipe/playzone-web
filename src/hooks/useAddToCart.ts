import { toast } from 'react-toastify';

import { useAppDispatch, useAppSelector } from '../app/hooks';
import { useAddCartItemMutation } from '../features/cart/cartApi';
import type { Game, GameEdition } from '../types/game';
import { getDefaultEdition } from '../extras/helpers';
import { addGameToCart } from '../features/cart/cartThunks';

function useAddToCart() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const [addCartItem] = useAddCartItemMutation();

  return async (game: Game, selectedEdition?: GameEdition) => {
    const edition = selectedEdition ?? getDefaultEdition(game);

    if (!edition) {
      toast.error(`${game.title} is not currently available for purchase`);
      return;
    }

    if (isLoggedIn) {
      try {
        await addCartItem({
          gameEditionId: edition.id,
          quantity: 1,
        }).unwrap();
        toast.success(`${game.title} (${edition.name}) added to cart`);
      } catch {
        toast.error(`Unable to add ${game.title} to your cart.`);
      }
      return;
    }

    const result = dispatch(addGameToCart(game, edition));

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
