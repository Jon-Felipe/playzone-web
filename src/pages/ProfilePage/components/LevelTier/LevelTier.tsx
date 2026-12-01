import { FaCoins, FaFire } from 'react-icons/fa';

import ProgressBar from '../../../../components/ProgressBar/ProgressBar';
import styles from './LevelTier.module.css';

function LevelTier() {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <h3>Level & Tier</h3>
        <span className={styles.levelBadge}>LVL 42</span>
      </div>

      <div className={styles.tierProgress}>
        <div className={styles.progressHeading}>
          <strong>Elite Tier Progress</strong>
          <strong className={styles.cyanText}>78%</strong>
        </div>
        <ProgressBar value={78.4} label='Elite tier progress' />
        <div className={styles.xpDetails}>
          <span>7,840 XP earned</span>
          <span>10,000 XP Goal</span>
        </div>
      </div>

      <div className={styles.rewardRow}>
        <span>
          <FaCoins className={styles.greenText} />
          Next Reward
        </span>
        <strong className={styles.greenText}>+2,000 PZ Credits</strong>
      </div>

      <div className={styles.rewardRow}>
        <span>
          <FaFire className={styles.cyanText} />
          Streak
        </span>
        <strong className={styles.cyanText}>7-Day Activity Streak</strong>
      </div>
    </section>
  );
}

export default LevelTier;
