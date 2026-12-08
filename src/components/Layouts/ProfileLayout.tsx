import { Outlet } from 'react-router';

import ProfileHero from '../../pages/ProfilePage/components/ProfileHero/ProfileHero';
import ProfileNavigation from '../../pages/ProfilePage/components/ProfileNavigation/ProfileNavigation';
import styles from './ProfileLayout.module.css';

function ProfileLayout() {
  return (
    <>
      <div className={styles.profileHeader}>
        <ProfileHero />
        <ProfileNavigation />
      </div>
      <Outlet />
    </>
  );
}

export default ProfileLayout;
