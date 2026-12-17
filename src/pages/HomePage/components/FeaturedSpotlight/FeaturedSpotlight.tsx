import { useState } from 'react';
import { FiBookmark, FiChevronLeft, FiChevronRight, FiPlay, FiThumbsUp } from 'react-icons/fi';
import { Link } from 'react-router';

import { getGameLabels } from '../../../../extras/genres';
import { formatPrice, getGamePricing } from '../../../../extras/helpers';
import type { Game } from '../../../../types/game';
import styles from './FeaturedSpotlight.module.css';

interface FeaturedSpotlightProps {
  games: Game[];
}

function FeaturedSpotlight({ games }: FeaturedSpotlightProps) {
  const [featuredGameIndex, setFeaturedGameIndex] = useState(0);
  const highlights = games.slice(0, 5);
  const featuredGame = highlights[featuredGameIndex];
  if (!featuredGame) return null;

  const { price } = getGamePricing(featuredGame);
  const labels = getGameLabels(featuredGame);

  return (
    <section className={styles.spotlight}>
      <div
        className={styles.hero}
        style={{ backgroundImage: `url(${featuredGame.coverImage})` }}
      >
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.badges}>
            <span className={styles.featuredBadge}>MAJOR EXPANSION</span>
            <span className={styles.ratingBadge}>
              <FiThumbsUp aria-hidden='true' />
              {featuredGame.rating.label} ({featuredGame.rating.percentage}%)
            </span>
            <span className={styles.locationBadge}>{labels[1]}</span>
          </div>

          <div className={styles.gameInfo}>
            <h1 className={styles.title}>
              {featuredGame.title}:<span>{featuredGame.subtitle}</span>
            </h1>
            <p className={styles.description}>{featuredGame.description}</p>

            <div className={styles.genres}>
              {labels.slice(0, 4).map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>

            <div className={styles.actions}>
              <div className={styles.priceBox}>
                <span className={styles.price}>
                  {price === undefined ? 'Price unavailable' : formatPrice(price)}
                </span>
              </div>
              <Link
                to={`/games/${featuredGame.slug}`}
                className={styles.exploreButton}
              >
                <FiPlay aria-hidden='true' />
                Explore Game
              </Link>
              <button
                type='button'
                className={styles.bookmarkButton}
                aria-label='Add to wishlist'
              >
                <FiBookmark aria-hidden='true' />
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside className={styles.highlights}>
        <div className={styles.highlightsHeader}>
          <h2>SPOTLIGHT HIGHLIGHTS</h2>
          <div className={styles.pagination}>
            <FiChevronLeft aria-hidden='true' />
            <span
              aria-label={`Featured game ${featuredGameIndex + 1} of ${highlights.length}`}
            >
              {featuredGameIndex + 1} / {highlights.length}
            </span>
            <FiChevronRight aria-hidden='true' />
          </div>
        </div>

        <div className={styles.highlightList}>
          {highlights.map((game, index) => {
            const pricing = getGamePricing(game);

            return (
              <button
                type='button'
                key={game.id}
                className={`${styles.highlightItem} ${
                  index === featuredGameIndex ? styles.active : ''
                }`}
                aria-label={`Highlight for ${game.title}`}
                aria-pressed={index === featuredGameIndex}
                onClick={() => setFeaturedGameIndex(index)}
              >
                <img
                  src={game.coverImage}
                  alt={`Highlight for ${game.title}`}
                  className={styles.highlightImage}
                />
                <div className={styles.highlightInfo}>
                  <h3>{game.title}</h3>
                  <div className={styles.highlightMeta}>
                    <span className={styles.rating}>
                      {game.rating.percentage}%
                    </span>
                    <span className={styles.highlightPrice}>
                      {pricing.price === undefined
                        ? 'Price unavailable'
                        : formatPrice(pricing.price)}
                    </span>
                  </div>
                </div>
                {index === featuredGameIndex && (
                  <span className={styles.activeIndicator} />
                )}
              </button>
            );
          })}
        </div>
      </aside>
    </section>
  );
}

export default FeaturedSpotlight;
