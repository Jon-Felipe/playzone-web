import { useState } from 'react';
import { Link } from 'react-router';

import AddToCartButton from '../../../../components/AddToCartButton/AddToCartButton';
import { getGameLabels } from '../../../../extras/genres';
import { formatPrice, getGamePricing } from '../../../../extras/helpers';
import type { Game } from '../../../../types/game';
import styles from './TrendingGames.module.css';

const tabs = ['Top Sellers', 'New Releases', 'Upcoming', 'Indie Gems'];
const badges = ['Top Rated', 'Trending', 'Popular', 'Featured'];

interface TrendingGamesProps {
  games: Game[];
}

function TrendingGames({ games }: TrendingGamesProps) {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const trendingGames = games.slice(0, 4);
  if (!trendingGames.length) return null;

  return (
    <section className={styles.trendingSection}>
      <div className={styles.trendingHeader}>
        <div>
          <span className={styles.trendingEyebrow}>CURATED STREAMS</span>
          <h2 className={styles.trendingTitle}>
            Recently Released &amp; Trending
          </h2>
        </div>

        <div className={styles.tabs}>
          {tabs.map((tab, index) => (
            <button
              type='button'
              key={tab}
              className={`${styles.tab} ${
                index === activeTabIndex ? styles.activeTab : ''
              }`}
              aria-pressed={index === activeTabIndex}
              onClick={() => setActiveTabIndex(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.trendingGrid}>
        {trendingGames.map((game, index) => {
          const { price } = getGamePricing(game);
          const labels = getGameLabels(game);

          return (
            <article className={styles.trendingCard} key={game.id}>
              <Link
                to={`/games/${game.slug}`}
                className={styles.trendingImageLink}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className={styles.trendingImage}
                  />
                  <div className={styles.trendingImageOverlay} />
                  <span className={styles.imageBadge}>{badges[index]}</span>
                </div>
              </Link>

              <div className={styles.trendingGameInfo}>
                <Link to={`/games/${game.slug}`} className={styles.gameName}>
                  {game.title}
                </Link>
                <p className={styles.developer}>
                  {game.developer} • {labels.slice(0, 2).join(' • ')}
                </p>
                <div className={styles.tags}>
                  {labels.slice(0, 2).map((label) => (
                    <span className={styles.tag} key={label}>
                      {label}
                    </span>
                  ))}
                </div>
                <div className={styles.cardBottom}>
                  <span className={styles.trendingPrice}>
                    {price === undefined ? 'Price unavailable' : formatPrice(price)}
                  </span>
                  <AddToCartButton game={game} className={styles.cartButton} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TrendingGames;
