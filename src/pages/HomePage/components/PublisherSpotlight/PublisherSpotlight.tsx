import { FiClock } from 'react-icons/fi';
import { Link } from 'react-router';

import styles from './PublisherSpotlight.module.css';

const publisherSpotlight = {
  title: 'PlayStation Studios Weekend Sale',
  description:
    'Save up to 20% on select PlayStation Studios games this weekend! Limited time offer. Buy now and enjoy exclusive deals!',
  timeRemaining: '3d 12h 45m',
  dealsCount: 10,
};

function PublisherSpotlight() {
  return (
    <section className={styles.publisherSpotlight}>
      <div className={styles.publisherContent}>
        <div className={styles.topInfo}>
          <span className={styles.publisherBadge}>PUBLISHER SPOTLIGHT</span>
          <span className={styles.timer}>
            <FiClock aria-hidden='true' />
            {publisherSpotlight.timeRemaining}
          </span>
        </div>
        <h2 className={styles.publisherTitle}>{publisherSpotlight.title}</h2>
        <p className={styles.publisherDescription}>
          {publisherSpotlight.description}
        </p>
      </div>

      <div className={styles.publisherActions}>
        <Link to='/' className={styles.dealsButton}>
          View All {publisherSpotlight.dealsCount} Deals
        </Link>
        <Link to='/' className={styles.franchiseButton}>
          Browse Franchise
        </Link>
      </div>
    </section>
  );
}

export default PublisherSpotlight;
