import {
  FaCalendarAlt,
  FaCheckCircle,
  FaCloud,
  FaMapMarkerAlt,
  FaShareAlt,
  FaSignOutAlt,
  FaTrophy,
  FaWifi,
} from 'react-icons/fa';
import { useNavigate } from 'react-router';

import heroImage from '../../../../assets/hero.png';
import { useAppDispatch, useAppSelector } from '../../../../app/hooks';
import { api } from '../../../../app/api/api';
import ProgressBar from '../../../../components/ProgressBar/ProgressBar';
import { logout } from '../../../../features/user/userSlice';
import type { UserProfile } from '../../../../features/user/userTypes';
import styles from './ProfileHero.module.css';

interface ProfileHeroProps {
  profile: UserProfile | undefined;
  isLoading: boolean;
}

const XP_PER_LEVEL = 10_000;

function ProfileHero({ profile, isLoading }: ProfileHeroProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const gamerTag = useAppSelector((state) => state.user.currentUser?.gamerTag);
  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const xpProgress = (xp / XP_PER_LEVEL) * 100;
  const remainingXp = Math.max(0, XP_PER_LEVEL - xp);
  const memberSince = profile
    ? new Intl.DateTimeFormat('en', {
        month: 'long',
        year: 'numeric',
      }).format(new Date(profile.createdAt))
    : '';

  function handleLogout() {
    localStorage.removeItem('playzone-access-token');
    dispatch(logout());
    dispatch(api.util.resetApiState());
    navigate('/login', { replace: true });
  }

  return (
    <section className={styles.profileHero}>
      <div className={styles.coverImage}>
        {profile?.coverUrl && (
          <img src={profile.coverUrl} alt='' className={styles.coverPhoto} />
        )}
      </div>

      <div className={styles.serverStatus}>
        <span className={styles.statusDot} />
        PZ CORE // NODE 04-LIS
        <span className={styles.stable}>STABLE</span>
      </div>

      <div className={styles.profileContent}>
        <div className={styles.avatarWrapper}>
          <img
            src={profile?.avatarUrl ?? heroImage}
            alt={`${profile?.displayName ?? 'User'} avatar`}
            className={styles.avatar}
          />
          <span className={styles.onlineIndicator} />
        </div>

        <div className={styles.profileInfo}>
          <div className={styles.nameRow}>
            <h1>
              {isLoading
                ? 'Loading profile...'
                : (profile?.displayName ?? 'Unnamed Player')}
            </h1>
            <FaCheckCircle className={styles.verified} />
            {gamerTag && <span className={styles.username}>@{gamerTag}</span>}
          </div>

          <div className={styles.badges}>
            {memberSince && (
              <span className={styles.badge}>
                <FaCalendarAlt /> Member since {memberSince}
              </span>
            )}
            {profile?.country && (
              <span className={styles.badge}>
                <FaMapMarkerAlt /> {profile.country}
              </span>
            )}
            <span className={`${styles.badge} ${styles.elite}`}>
              <FaTrophy /> Level {level}
            </span>
            <span className={`${styles.badge} ${styles.cloud}`}>
              <FaCloud /> Cloud: Synchronized
            </span>
            <span className={`${styles.badge} ${styles.ping}`}>
              <FaWifi /> 14ms (EU-West)
            </span>
          </div>

          {profile?.bio && <p className={styles.bio}>"{profile.bio}"</p>}
        </div>

        <div className={styles.profileRight}>
          <div className={styles.actions}>
            <button type='button' className={styles.shareButton}>
              <FaShareAlt aria-hidden='true' /> Share Profile
            </button>
            <button
              type='button'
              className={styles.logoutButton}
              onClick={handleLogout}
            >
              <FaSignOutAlt aria-hidden='true' /> Log out
            </button>
          </div>

          <div className={styles.levelCard}>
            <div className={styles.levelTop}>
              <div className={styles.levelInfo}>
                <span className={styles.levelNumber}>LVL {level}</span>
                <strong>Current Level</strong>
              </div>
              <span className={styles.xpText}>
                {xp.toLocaleString()} / {XP_PER_LEVEL.toLocaleString()} XP
              </span>
            </div>

            <ProgressBar
              value={xpProgress}
              label={`Level ${level} experience progress`}
              className={styles.progressBar}
            />

            <div className={styles.progressBottom}>
              <span>Progress: {Math.round(xpProgress)}%</span>
              <strong>
                {remainingXp.toLocaleString()} XP to Level {level + 1}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileHero;
