import {
  FiBookmark,
  FiCheck,
  FiGift,
  FiShield,
  FiShoppingCart,
  FiZap,
} from 'react-icons/fi';

import type { Game, GameEdition } from '../../../types/game';
import { formatPrice, getDiscount } from '../../../extras/helpers';
import useCartItem from '../../../hooks/useCartItem';
import styles from '../GamesPage.module.css';

interface PurchaseCardProps {
  game: Game;
  edition: GameEdition;
  onEditionChange: (edition: GameEdition) => void;
  onAddToCart: (edition: GameEdition) => void;
}

function PurchaseCard({
  game,
  edition,
  onEditionChange,
  onAddToCart,
}: PurchaseCardProps) {
  const discount = getDiscount(edition);
  const savings = edition.originalPrice - edition.price;
  const cartItem = useCartItem(game.id);
  const isEditionInCart = cartItem?.editionId === edition.id;
  const addLabel = isEditionInCart
    ? 'In Cart'
    : cartItem
      ? 'Switch Edition'
      : 'Add to Cart';

  return (
    <div className={styles.purchaseCard}>
      <fieldset className={styles.editions}>
        <legend>SELECT EDITION</legend>
        {game.editions.map((item) => (
          <label className={styles.editionOption} key={item.id}>
            <input
              type="radio"
              name={`game-edition-${game.id}`}
              value={item.id}
              checked={edition.id === item.id}
              onChange={() => onEditionChange(item)}
            />
            <span className={styles.editionInfo}>
              <strong>{item.name}</strong>
              <small>{item.description}</small>
            </span>
            <span className={styles.editionPrice}>
              {formatPrice(item.price)}
            </span>
          </label>
        ))}
      </fieldset>

      <div className={styles.totalHeader}>
        <span>TOTAL PAYABLE</span>
        <strong>TAX INCLUDED</strong>
      </div>

      <div className={styles.totalPrice}>
        <strong>{formatPrice(edition.price)}</strong>
        {discount > 0 && (
          <>
            <del>{formatPrice(edition.originalPrice)}</del>
            <span>SAVE {formatPrice(savings)}</span>
          </>
        )}
      </div>

      <div className={styles.discountLabel}>
        {discount > 0
          ? `${discount}% DISCOUNT APPLIED`
          : edition.name.toUpperCase()}
      </div>

      <div className={styles.purchaseActions}>
        <button
          type="button"
          className={styles.addToCart}
          disabled={isEditionInCart}
          onClick={() => onAddToCart(edition)}
        >
          {isEditionInCart ? (
            <FiCheck aria-hidden="true" />
          ) : (
            <FiShoppingCart aria-hidden="true" />
          )}
          <span>{addLabel}</span>
        </button>

        <div className={styles.secondaryActions}>
          <button type="button">
            <FiBookmark aria-hidden="true" />
            Wishlist
          </button>
          <button type="button">
            <FiGift aria-hidden="true" />
            Gift Friend
          </button>
        </div>
      </div>

      <div className={styles.deliveryInfo}>
        <div className={styles.deliveryItem}>
          <FiZap className={styles.deliveryIcon} aria-hidden="true" />
          <p>
            <strong>Instant Delivery:</strong> Key immediately bound to your
            library.
          </p>
        </div>
        <div className={styles.deliveryItem}>
          <FiShield className={styles.shieldIcon} aria-hidden="true" />
          <p>
            <strong>14-Day Guarantee:</strong> Refundable under 2 hrs play.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PurchaseCard;
