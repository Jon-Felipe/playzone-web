import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router';

import GameCollection from '../../../../components/GameCollection/GameCollection';
import { dummyGames } from '../../../../extras/dummy_data';
import styles from './PopularGames.module.css';

function PopularGames() {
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

      <GameCollection games={dummyGames.slice(0, 4)} view='grid' />
    </section>
  );
}

export default PopularGames;
