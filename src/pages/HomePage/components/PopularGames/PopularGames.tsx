import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router';

import GameCollection from '../../../../components/GameCollection/GameCollection';
import type { Game } from '../../../../types/game';
import styles from './PopularGames.module.css';

interface PopularGamesProps {
  games: Game[];
}

function PopularGames({ games }: PopularGamesProps) {
  const popularGames = games.slice(0, 4);
  if (!popularGames.length) return null;

  return (
    <section className={styles.popularSection}>
      <div className={styles.sectionHeader}>
        <div>
          <span className={styles.eyebrow}>TOP CHARTS</span>
          <h2 className={styles.sectionTitle}>Popular This Week</h2>
        </div>
        <Link to='/' className={styles.viewAll}>
          See All Top Sellers
          <FiArrowRight aria-hidden='true' />
        </Link>
      </div>

      <GameCollection games={popularGames} view='grid' />
    </section>
  );
}

export default PopularGames;
