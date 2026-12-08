import ContinuePlaying from './components/ContinuePlaying/ContinuePlaying';
import FriendsOnline from './components/FriendsOnline/FriendsOnline';
import LevelTier from './components/LevelTier/LevelTier';
import ProfileStats from './components/ProfileStats/ProfileStats';
import RecentAchievements from './components/RecentAchievements/RecentAchievements';
import RecentActivity from './components/RecentActivity/RecentActivity';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  return (
    <div>
      <div className={styles.statsContainer}>
        <ProfileStats />
      </div>

      <section className={styles.dashboard}>
        <div className={styles.mainColumn}>
          <ContinuePlaying />
          <RecentActivity />
        </div>

        <aside className={styles.sideColumn}>
          <LevelTier />
          <RecentAchievements />
          <FriendsOnline />
        </aside>
      </section>
    </div>
  );
}

export default ProfilePage;
