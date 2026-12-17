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
import styles from './GameListCard.module.css';

interface GameListCardProps {
  game: Game;
}

function GameListCard({ game }: GameListCardProps) {
  const { price, discount, originalPrice } = getGamePricing(game);
  const labels = getGameLabels(game);

  return (
    <article className={styles.gameListCard}>
      <div className={styles.imageContainer}>
        <Link to={`/games/${game.slug}`} className={styles.imageLink}>
          <img
            src={game.coverImage}
            alt={game.title}
            className={styles.gameImage}
            loading='lazy'
          />
          <div className={styles.imageOverlay} />
          {discount > 0 && (
            <span className={styles.discountBadge}>-{discount}%</span>
          )}
        </Link>

        <button
          type='button'
          className={styles.wishlistButton}
          aria-label={`Add ${game.title} to wishlist`}
        >
          <FiHeart aria-hidden='true' />
        </button>
      </div>

      <div className={styles.gameDetails}>
        <div className={styles.gameMeta}>
          <span>{game.developer}</span>
          <span>{formatReleaseDate(game.releaseDate)}</span>
        </div>

        <Link to={`/games/${game.slug}`} className={styles.gameTitle}>
          {game.title}
        </Link>

        <p className={styles.description}>{game.description}</p>

        <div className={styles.footerDetails}>
          <div className={styles.genreTags}>
            {labels.slice(0, 3).map((label) => (
              <span className={styles.genreTag} key={label}>
                {label}
              </span>
            ))}
          </div>

          <div className={styles.platformIcons} aria-label='PC and cloud'>
            <FiMonitor aria-hidden='true' />
            <FiCloud aria-hidden='true' />
          </div>
        </div>
      </div>

      <div className={styles.purchase}>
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

        <AddToCartButton game={game} className={styles.buyButton} />
      </div>
    </article>
  );
}

export default GameListCard;
