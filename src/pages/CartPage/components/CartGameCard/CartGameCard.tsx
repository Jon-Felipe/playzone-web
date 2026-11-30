import { FiBookmark, FiGift, FiTrash2 } from 'react-icons/fi';

import { useAppDispatch } from '../../../../app/hooks';
import { removeItem } from '../../../../features/cart/cartSlice';
import type { CartItem } from '../../../../features/cart/cartSlice';
import type { Game } from '../../../../types/game';
import { formatPrice, getDiscount } from '../../../../extras/helpers';
import styles from './CartGameCard.module.css';

interface CartGameCardProps {
  item: CartItem;
  game: Game;
}

function CartGameCard({ item, game }: CartGameCardProps) {
  const dispatch = useAppDispatch();
  const edition =
    game.editions.find((currentEdition) => currentEdition.id === item.editionId) ??
    game.editions[0];
  const discount = getDiscount(edition);

  return (
    <article className={styles.cartGameCard}>
      <div className={styles.imageWrapper}>
        <img
          src={game.coverImage}
          alt={game.title}
          className={styles.gameImage}
        />
        {discount > 0 && (
          <span className={styles.discountBadge}>-{discount}%</span>
        )}
      </div>

      <div className={styles.cardContent}>
        <div className={styles.titleRow}>
          <div>
            <span className={styles.editionName}>{edition.name}</span>
            <h2>{game.title}</h2>
            {edition.id !== 'standard' && (
              <p className={styles.includedContent}>
                Includes: {edition.includedContent.slice(1).join(', ')}
              </p>
            )}
          </div>

          <div className={styles.price}>
            {discount > 0 && (
              <del>{formatPrice(edition.originalPrice * item.quantity)}</del>
            )}
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </div>
        </div>

        <div className={styles.gameTags}>
          {game.genres.slice(0, 3).map((genre) => (
            <span key={genre}>{genre}</span>
          ))}
        </div>

        <div className={styles.cardFooter}>
          <label className={styles.giftOption}>
            <input type='checkbox' />
            <FiGift aria-hidden='true' />
            <span>Purchase as a gift</span>
          </label>

          <div className={styles.itemActions}>
            <button type='button'>
              <FiBookmark aria-hidden='true' />
              <span>Move to Wishlist</span>
            </button>
            <button
              type='button'
              className={styles.removeButton}
              onClick={() =>
                dispatch(
                  removeItem({ id: item.id, editionId: item.editionId }),
                )
              }
            >
              <FiTrash2 aria-hidden='true' />
              <span>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartGameCard;
