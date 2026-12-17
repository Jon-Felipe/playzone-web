import { FiCheck, FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router';

import type { Game } from '../../types/game';
import { getDefaultEdition } from '../../extras/helpers';
import useAddToCart from '../../hooks/useAddToCart';
import useCartItem from '../../hooks/useCartItem';

interface AddToCartButtonProps {
  game: Game;
  className?: string;
}

function AddToCartButton({ game, className }: AddToCartButtonProps) {
  const addToCart = useAddToCart();
  const isInCart = Boolean(useCartItem(game.id));
  const edition = getDefaultEdition(game);

  if (!edition) {
    return (
      <Link
        to={`/games/${game.slug}`}
        className={className}
        aria-label={`View ${game.title}`}
      >
        <FiShoppingCart aria-hidden='true' />
        <span>View game</span>
      </Link>
    );
  }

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
