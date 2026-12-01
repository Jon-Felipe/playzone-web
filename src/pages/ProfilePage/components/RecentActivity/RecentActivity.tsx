import { FaBookmark, FaClock, FaGamepad } from 'react-icons/fa';

import styles from './RecentActivity.module.css';

const activities = [
  {
    title: 'Unlocked First Blood achievement',
    highlight: 'First Blood',
    time: '2 hours ago',
    color: 'purple',
    icon: <FaGamepad />,
  },
  {
    title: 'Played The Witcher 3 for 3 hours',
    highlight: 'The Witcher 3',
    time: '5 hours ago',
    color: 'cyan',
    icon: <FaClock />,
  },
  {
    title: 'Added Cyberpunk 2077 to wishlist',
    highlight: 'Cyberpunk 2077',
    time: '1 day ago',
    color: 'green',
    icon: <FaBookmark />,
  },
];

function RecentActivity() {
  return (
    <section className={styles.activitySection}>
      <div className={styles.sectionHeader}>
        <h2>Recent Activity</h2>
        <span className={styles.activitySubtitle}>Real-time sync telemetry</span>
      </div>

      <div className={styles.activityPanel}>
        <div className={styles.timeline}>
          {activities.map((activity) => (
            <div className={styles.activityItem} key={activity.title}>
              <div
                className={`${styles.activityIcon} ${styles[activity.color]}`}
              >
                {activity.icon}
              </div>
              <div className={styles.activityDetails}>
                <p>
                  {activity.title.split(activity.highlight)[0]}
                  <strong>{activity.highlight}</strong>
                  {activity.title.split(activity.highlight)[1]}
                </p>
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecentActivity;
