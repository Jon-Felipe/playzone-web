import { Link } from 'react-router';
import { FiCloud, FiHeart, FiMonitor, FiThumbsUp } from 'react-icons/fi';

// components
import AddToCartButton from '../AddToCartButton/AddToCartButton';

// extras
import type { Game } from '../../types/game';
import {
  formatPrice,
  formatReleaseDate,
  getGamePricing,
} from '../../extras/helpers';
import { getGameLabels } from '../../extras/genres';
import styles from './GameCard.module.css';

interface GameCardProps {
  game: Game;
}

function GameCard({ game }: GameCardProps) {
  const { price, discount, originalPrice } = getGamePricing(game);
  const labels = getGameLabels(game);

  return (
    <article className={styles.gameCard}>
      <div className={styles.imageContainer}>
        <Link to={`/games/${game.slug}`} className={styles.imageLink}>
          <img
            src={game.coverImage}
            alt={game.title}
            className={styles.gameImage}
            loading='lazy'
          />

          <div className={styles.imageOverlay} />

          <div className={styles.imageBadges}>
            {discount > 0 && (
              <span className={styles.discountBadge}>-{discount}%</span>
            )}

            {game.editions.length > 1 && (
              <span className={styles.editionBadge}>Standard Edition</span>
            )}
          </div>

          <div className={styles.platformIcons} aria-label='PC and cloud'>
            <span className={styles.platformIcon}>
              <FiMonitor aria-hidden='true' />
            </span>
            <span className={styles.platformIcon}>
              <FiCloud aria-hidden='true' />
            </span>
          </div>
        </Link>

        <button
          type='button'
          className={styles.wishlistButton}
          aria-label={`Add ${game.title} to wishlist`}
        >
          <FiHeart aria-hidden='true' />
        </button>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.gameMeta}>
          <span className={styles.developer}>{game.developer}</span>
          <span className={styles.releaseDate}>
            {formatReleaseDate(game.releaseDate)}
          </span>
        </div>

        <Link to={`/games/${game.slug}`} className={styles.gameTitle}>
          {game.title}
        </Link>

        <div className={styles.genreTags}>
          {labels.slice(0, 3).map((label) => (
            <span className={styles.genreTag} key={label}>
              {label}
            </span>
          ))}
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.priceAndRating}>
            <div className={styles.cardRating}>
              <FiThumbsUp aria-hidden='true' />
              <span>
                {game.rating.label} ({game.rating.percentage}%)
              </span>
            </div>

            <div className={styles.priceContainer}>
              {discount > 0 && (
                <span className={styles.originalPrice}>
                  {formatPrice(originalPrice)}
                </span>
              )}

              <span className={styles.cardPrice}>
                {price === undefined ? 'Price unavailable' : formatPrice(price)}
              </span>
            </div>
          </div>

          <AddToCartButton game={game} className={styles.buyButton} />
        </div>
      </div>
    </article>
  );
}

export default GameCard;
