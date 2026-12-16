import { FiMonitor, FiPlus, FiThumbsUp } from 'react-icons/fi';

import type { Game } from '../../../types/game';
import { getGameGenres, getGameLabels } from '../../../extras/genres';
import { getGamePublisher } from '../../../extras/publishers';
import { formatDate } from '../../../extras/helpers';
import styles from '../GamesPage.module.css';

interface GameHeaderProps {
  game: Game;
}

function GameHeader({ game }: GameHeaderProps) {
  const genres = getGameGenres(game);
  const labels = getGameLabels(game);
  const publisher = getGamePublisher(game);

  return (
    <header className={styles.gameHeader}>
      <div className={styles.breadcrumbs}>
        <span>
          <FiMonitor aria-hidden="true" />
          Store
        </span>
        <span>/</span>
        <span>Games</span>
        <span>/</span>
        <span>{genres[0]?.name ?? labels[0] ?? 'Catalog'}</span>
        <span>/</span>
        <strong>{game.title}</strong>
      </div>

      <div className={styles.badges}>
        <span className={styles.badge}>FEATURED GAME</span>
        {game.enhancedYear && (
          <span className={`${styles.badge} ${styles.greenBadge}`}>
            <span className={styles.statusDot} />
            ENHANCED {game.enhancedYear}
          </span>
        )}
        <span className={`${styles.badge} ${styles.blueBadge}`}>
          <FiMonitor aria-hidden="true" />
          PC COMPATIBLE
        </span>
      </div>

      <h1 className={styles.title}>
        {game.title}
        {game.subtitle && (
          <span className={styles.subtitle}>: {game.subtitle}</span>
        )}
      </h1>

      <div className={styles.metadata}>
        <div>
          <span className={styles.muted}>Developer:</span>
          <strong>{game.developer}</strong>
        </div>
        <div>
          <span className={styles.muted}>Publisher:</span>
          <strong>{game.publisherName ?? publisher?.name ?? 'Not specified'}</strong>
        </div>
        <div>
          <span className={styles.muted}>Release Date:</span>
          <strong>{formatDate(game.releaseDate)}</strong>
          {game.enhancedYear && (
            <span className={styles.enhanced}>
              (Enhanced {game.enhancedYear})
            </span>
          )}
        </div>
        <div className={styles.rating}>
          <FiThumbsUp aria-hidden="true" />
          <strong>{game.rating.label}</strong>
          <span>
            ({game.rating.percentage}% of {game.reviewCount.toLocaleString()}{' '}
            reviews)
          </span>
        </div>
      </div>

      <div className={styles.tags}>
        {labels.map((label) => (
          <span className={styles.tag} key={label}>
            {label}
          </span>
        ))}
        <span className={styles.addTag} aria-hidden="true">
          <FiPlus />
        </span>
      </div>
    </header>
  );
}

export default GameHeader;
