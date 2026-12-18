import { FiBookmark, FiGift, FiTrash2 } from 'react-icons/fi';

import type { Game, GameEdition } from '../../../../../types/game';
import { formatPrice, getDiscount } from '../../../../../extras/helpers';
import { getGameLabels } from '../../../../../extras/genres';
import styles from './CartGameCard.module.css';

interface CartGameCardProps {
  game: Game;
  edition: GameEdition;
  availabilityReason: string | null;
  isRemoving: boolean;
  onRemove: () => void;
}

function CartGameCard({
  game,
  edition,
  availabilityReason,
  isRemoving,
  onRemove,
}: CartGameCardProps) {
  const discount = getDiscount(edition);
  const labels = getGameLabels(game);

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
            {edition.slug !== 'standard' && (
              <p className={styles.includedContent}>
                Includes: {edition.includedContent.slice(1).join(', ')}
              </p>
            )}
            {availabilityReason && (
              <p className={styles.includedContent}>{availabilityReason}</p>
            )}
          </div>

          <div className={styles.price}>
            {discount > 0 && (
              <del>{formatPrice(edition.originalPrice)}</del>
            )}
            <strong>{formatPrice(edition.price)}</strong>
          </div>
        </div>

        <div className={styles.gameTags}>
          {labels.slice(0, 3).map((label) => (
            <span key={label}>{label}</span>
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
              onClick={onRemove}
              disabled={isRemoving}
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
