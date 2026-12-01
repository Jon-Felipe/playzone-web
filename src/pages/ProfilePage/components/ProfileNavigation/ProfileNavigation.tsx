import {
  FaBookmark,
  FaEye,
  FaGamepad,
  FaSlidersH,
  FaThLarge,
  FaTrophy,
  FaUsers,
} from 'react-icons/fa';
import { NavLink } from 'react-router';

import styles from './ProfileNavigation.module.css';

const navigation = [
  { name: 'Overview', path: '/profile', icon: <FaThLarge /> },
  {
    name: 'Library',
    path: '/profile/library',
    icon: <FaGamepad />,
    count: 86,
  },
  {
    name: 'Achievements',
    path: '/profile/achievements',
    icon: <FaTrophy />,
    count: 642,
  },
  {
    name: 'Friends',
    path: '/profile/friends',
    icon: <FaUsers />,
    online: true,
  },
  {
    name: 'Wishlist',
    path: '/profile/wishlist',
    icon: <FaBookmark />,
  },
  {
    name: 'Settings',
    path: '/profile/settings',
    icon: <FaSlidersH />,
  },
];

function ProfileNavigation() {
  return (
    <nav className={styles.profileNav}>
      <div className={styles.navItems}>
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/profile'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            {item.icon}
            <span>{item.name}</span>
            {item.count && <span className={styles.navCount}>{item.count}</span>}
            {item.online && <span className={styles.navOnline} />}
          </NavLink>
        ))}
      </div>

      <div className={styles.publicView}>
        <span>Public Profile View</span>
        <button
          type='button'
          className={styles.viewButton}
          aria-label='Preview public profile'
        >
          <FaEye aria-hidden='true' />
        </button>
      </div>
    </nav>
  );
}

export default ProfileNavigation;
