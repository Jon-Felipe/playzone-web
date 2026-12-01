import { FaCubes, FaGamepad, FaTrophy } from 'react-icons/fa';

import styles from './RecentAchievements.module.css';

const achievements = [
  {
    name: 'First Blood',
    game: 'Cyberpunk 2077',
    date: 'April 2024',
    rarity: 'Common',
    color: 'purple',
    icon: <FaGamepad />,
  },
  {
    name: 'Master Explorer',
    game: 'The Witcher 3',
    date: 'March 2024',
    rarity: 'Rare',
    color: 'green',
    icon: <FaTrophy />,
  },
  {
    name: 'Builder Extraordinaire',
    game: 'Minecraft',
    date: 'February 2024',
    rarity: 'Epic',
    color: 'blue',
    icon: <FaCubes />,
  },
];

function RecentAchievements() {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h3>Recent Achievements</h3>
          <p className={styles.panelSubtitle}>642 Total Unlocked</p>
        </div>
        <span className={styles.viewLink}>View All</span>
      </div>

      <div className={styles.achievementList}>
        {achievements.map((item) => (
          <div className={styles.achievementItem} key={item.name}>
            <div
              className={`${styles.achievementIcon} ${styles[item.color]}`}
            >
              {item.icon}
            </div>
            <div className={styles.achievementDetails}>
              <strong>{item.name}</strong>
              <span>
                {item.game} • {item.date}
              </span>
            </div>
            <span className={`${styles.rarity} ${styles[item.color]}`}>
              {item.rarity}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentAchievements;
