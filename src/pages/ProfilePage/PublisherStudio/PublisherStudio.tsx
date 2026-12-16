import type { CSSProperties } from 'react';
import { FiEdit3, FiExternalLink, FiPlus } from 'react-icons/fi';
import { Link, Navigate } from 'react-router';

import { useAppSelector } from '../../../app/hooks';
import { useGetMyPublisherQuery } from '../../../features/publisher/publisherApi';
import styles from './PublisherStudio.module.css';

function PublisherStudio() {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const isPublisher =
    currentUser?.role === 'publisher' || Boolean(currentUser?.publisherId);
  const { data: publisher, isLoading } = useGetMyPublisherQuery(undefined, {
    skip: !isPublisher,
  });

  if (!isPublisher) {
    return <Navigate to='/profile' replace />;
  }

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <div
            className={styles.logo}
            style={
              publisher?.accentColor
                ? ({ '--publisher-accent': publisher.accentColor } as CSSProperties)
                : undefined
            }
          >
            {publisher?.image ? (
              <img src={publisher.image} alt={`${publisher.name} logo`} />
            ) : (
              <span>
                {(publisher?.name ?? currentUser?.gamerTag ?? 'PZ')
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
            )}
          </div>

          <div className={styles.heading}>
            <span className={styles.eyebrow}>PUBLISHER WORKSPACE</span>
            <div className={styles.titleRow}>
              <h1>{isLoading ? 'Loading publisher...' : publisher?.name}</h1>
              <span className={styles.status}>Active publisher</span>
            </div>
            <p>{publisher?.description}</p>
            {publisher?.location && (
              <span className={styles.location}>{publisher.location}</span>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          {publisher && (
            <Link
              className={styles.secondaryAction}
              to={`/store/publishers/${publisher.slug}`}
            >
              <FiExternalLink aria-hidden='true' />
              View public page
            </Link>
          )}
          <Link className={styles.secondaryAction} to='/profile/settings'>
            <FiEdit3 aria-hidden='true' />
            Publisher settings
          </Link>
          <Link
            className={styles.primaryAction}
            to='/profile/publisher/games/new'
          >
            <FiPlus aria-hidden='true' />
            Create Game
          </Link>
        </div>
      </header>
    </section>
  );
}

export default PublisherStudio;
