import { FaBookmark, FaClock, FaGamepad, FaTrophy } from 'react-icons/fa';

import styles from './ProfileStats.module.css';

const stats = [
  {
    title: 'GAMES OWNED',
    value: 86,
    description: '+4 this month',
    icon: <FaGamepad />,
    color: 'purple',
  },
  {
    title: 'HOURS PLAYED',
    value: 1284,
    suffix: 'h',
    description: 'Top 8% globally',
    icon: <FaClock />,
    color: 'cyan',
  },
  {
    title: 'ACHIEVEMENTS',
    value: 642,
    description: '72% completion rate',
    icon: <FaTrophy />,
    color: 'green',
  },
  {
    title: 'WISHLIST',
    value: 24,
    description: 'Keep an eye on these',
    icon: <FaBookmark />,
    color: 'purple',
  },
];

function ProfileStats() {
  return (
    <section className={styles.statsGrid}>
      {stats.map((stat) => (
        <div className={styles.statCard} key={stat.title}>
          <div className={styles.statContent}>
            <span className={styles.statTitle}>{stat.title}</span>
            <div className={styles.statValue}>
              {stat.value}
              {stat.suffix && <span className={styles.suffix}>{stat.suffix}</span>}
            </div>
            <span
              className={`${styles.statDescription} ${styles[stat.color]}`}
            >
              {stat.description}
            </span>
          </div>
          <div className={`${styles.iconBox} ${styles[stat.color]}`}>
            {stat.icon}
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProfileStats;
