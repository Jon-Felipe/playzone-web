import { FaCommentAlt } from 'react-icons/fa';

import styles from './FriendsOnline.module.css';

const friends = [
  { name: 'Alice', initials: 'A', status: 'Online' },
  { name: 'Bob', initials: 'B', status: 'Online' },
  { name: 'Charlie', initials: 'C', status: 'Offline' },
  { name: 'Diana', initials: 'D', status: 'Online' },
];

function FriendsOnline() {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div className={styles.friendsHeading}>
          <h3>Friends Online</h3>
          <span className={styles.countBadge}>4 / 32</span>
        </div>
        <span className={styles.viewLink}>View All</span>
      </div>

      <div className={styles.friendsList}>
        {friends.map((friend) => (
          <div className={styles.friendItem} key={friend.name}>
            <div className={styles.friendAvatar}>
              {friend.initials}
              <span
                className={
                  friend.status === 'Online' ? styles.friendOnline : ''
                }
              />
            </div>
            <div className={styles.friendDetails}>
              <strong>{friend.name}</strong>
              <span>{friend.status}</span>
            </div>
            <button
              type='button'
              className={styles.messageButton}
              aria-label={`Message ${friend.name}`}
            >
              <FaCommentAlt aria-hidden='true' />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FriendsOnline;
