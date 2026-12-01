import {
  FaCalendarAlt,
  FaCheckCircle,
  FaCloud,
  FaCog,
  FaMapMarkerAlt,
  FaPen,
  FaShareAlt,
  FaTrophy,
  FaWifi,
} from 'react-icons/fa';

import heroImage from '../../../../assets/hero.png';
import ProgressBar from '../../../../components/ProgressBar/ProgressBar';
import styles from './ProfileHero.module.css';

function ProfileHero() {
  return (
    <section className={styles.profileHero}>
      <div className={styles.coverImage} />

      <div className={styles.serverStatus}>
        <span className={styles.statusDot} />
        PZ CORE // NODE 04-LIS
        <span className={styles.stable}>STABLE</span>
      </div>

      <div className={styles.profileContent}>
        <div className={styles.avatarWrapper}>
          <img src={heroImage} alt='Profile avatar' className={styles.avatar} />
          <span className={styles.onlineIndicator} />
        </div>

        <div className={styles.profileInfo}>
          <div className={styles.nameRow}>
            <h1>Operative</h1>
            <FaCheckCircle className={styles.verified} />
            <span className={styles.username}>@shadow_stalker99</span>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>
              <FaCalendarAlt /> Member since April 2024
            </span>
            <span className={styles.badge}>
              <FaMapMarkerAlt /> South Africa
            </span>
            <span className={`${styles.badge} ${styles.elite}`}>
              <FaTrophy /> Elite Tier
            </span>
            <span className={`${styles.badge} ${styles.cloud}`}>
              <FaCloud /> Cloud: Synchronized
            </span>
            <span className={`${styles.badge} ${styles.ping}`}>
              <FaWifi /> 14ms (EU-West)
            </span>
          </div>

          <p className={styles.bio}>
            "Exploring new worlds, chasing impossible builds, and never leaving
            a side quest unfinished."
          </p>
        </div>

        <div className={styles.profileRight}>
          <div className={styles.actions}>
            <button type='button' className={styles.editButton}>
              <FaPen aria-hidden='true' /> Edit Profile
            </button>
            <button type='button' className={styles.shareButton}>
              <FaShareAlt aria-hidden='true' /> Share Profile
            </button>
            <button
              type='button'
              className={styles.settingsButton}
              aria-label='Profile settings'
            >
              <FaCog aria-hidden='true' />
            </button>
          </div>

          <div className={styles.levelCard}>
            <div className={styles.levelTop}>
              <div className={styles.levelInfo}>
                <span className={styles.levelNumber}>LVL 42</span>
                <strong>Elite Tier</strong>
              </div>
              <span className={styles.xpText}>7,840 / 10,000 XP</span>
            </div>

            <ProgressBar
              value={78.4}
              label='Level 42 experience progress'
              className={styles.progressBar}
            />

            <div className={styles.progressBottom}>
              <span>Progress: 78%</span>
              <strong>2,160 XP to Level 43</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileHero;
