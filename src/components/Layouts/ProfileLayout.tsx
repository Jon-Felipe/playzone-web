import { Outlet } from 'react-router';

import { useGetProfileQuery } from '../../features/user/userApi';
import type { UserProfile } from '../../features/user/userTypes';
import ProfileHero from '../../pages/ProfilePage/components/ProfileHero/ProfileHero';
import ProfileNavigation from '../../pages/ProfilePage/components/ProfileNavigation/ProfileNavigation';
import styles from './ProfileLayout.module.css';

export interface ProfileOutletContext {
  profile: UserProfile | undefined;
  isLoading: boolean;
}

function ProfileLayout() {
  const { data: profile, isLoading } = useGetProfileQuery();

  return (
    <>
      <div className={styles.profileHeader}>
        <ProfileHero profile={profile} isLoading={isLoading} />
        <ProfileNavigation />
      </div>
      <Outlet context={{ profile, isLoading } satisfies ProfileOutletContext} />
    </>
  );
}

export default ProfileLayout;
