import { FiCheck, FiShoppingCart } from 'react-icons/fi';

import type { Game } from '../../types/game';
import useAddToCart from '../../hooks/useAddToCart';
import useCartItem from '../../hooks/useCartItem';

interface AddToCartButtonProps {
  game: Game;
  className?: string;
}

function AddToCartButton({ game, className }: AddToCartButtonProps) {
  const addToCart = useAddToCart();
  const isInCart = Boolean(useCartItem(game.id));

  return (
    <button
      type='button'
      className={className}
      aria-label={
        isInCart ? `${game.title} is in your cart` : `Add ${game.title} to cart`
      }
      disabled={isInCart}
      onClick={() => addToCart(game)}
    >
      {isInCart ? (
        <FiCheck aria-hidden='true' />
      ) : (
        <FiShoppingCart aria-hidden='true' />
      )}
      <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
    </button>
  );
}

export default AddToCartButton;
