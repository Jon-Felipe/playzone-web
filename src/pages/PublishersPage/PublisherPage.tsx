import type { CSSProperties } from 'react';
import { FiArrowRight, FiMapPin, FiThumbsUp } from 'react-icons/fi';
import { Link } from 'react-router';

import { dummyGames } from '../../extras/dummy_data';
import { gamePublishers } from '../../extras/publishers';
import type { Publisher } from '../../types/game';
import styles from './PublisherPage.module.css';

function getInitials(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function getPublisherCatalog(publisher: Publisher) {
  return dummyGames.filter((game) => game.publisherId === publisher.id);
}

function getAverageRating(ratings: number[]) {
  if (ratings.length === 0) return 0;

  return Math.round(
    ratings.reduce((total, rating) => total + rating, 0) / ratings.length,
  );
}

function PublisherPage() {
  const activePublishers = gamePublishers.filter((publisher) =>
    dummyGames.some((game) => game.publisherId === publisher.id),
  );

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <span className={styles.eyebrow}>MEET THE CREATORS</span>
        <div className={styles.headingRow}>
          <div>
            <h1>Browse Publishers</h1>
            <p>
              Discover studios and publishing teams behind your favorite games,
              then explore their full catalogs.
            </p>
          </div>
          <span className={styles.publisherCount}>
            {activePublishers.length} publishers
          </span>
        </div>
      </header>

      <section className={styles.publisherGrid} aria-label='Game publishers'>
        {activePublishers.map((publisher) => {
          const catalog = getPublisherCatalog(publisher);
          const topHit = [...catalog].sort(
            (left, right) =>
              right.rating.percentage - left.rating.percentage,
          )[0];
          const averageRating = getAverageRating(
            catalog.map((game) => game.rating.percentage),
          );

          return (
            <article
              className={styles.publisherCard}
              key={publisher.id}
              style={{
                '--publisher-accent':
                  publisher.accentColor ?? 'var(--primary)',
              } as CSSProperties}
            >
              <div className={styles.cardHeader}>
                <div className={styles.publisherIdentity}>
                  <span className={styles.avatar} aria-hidden='true'>
                    {getInitials(publisher.name)}
                  </span>
                  <div className={styles.publisherHeading}>
                    <h2>{publisher.name}</h2>
                    <span className={styles.location}>
                      <FiMapPin aria-hidden='true' />
                      {publisher.location}
                    </span>
                  </div>
                </div>

                <span className={styles.publisherRating}>
                  <FiThumbsUp aria-hidden='true' />
                  {averageRating}% pos.
                </span>
              </div>

              <div className={styles.tags}>
                {publisher.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <p className={styles.description}>{publisher.description}</p>

              {topHit && (
                <Link to={`/games/${topHit.id}`} className={styles.topHit}>
                  <img
                    src={topHit.coverImage}
                    alt=''
                    className={styles.topHitImage}
                    loading='lazy'
                  />
                  <div className={styles.topHitDetails}>
                    <span className={styles.topHitLabel}>TOP HIT</span>
                    <strong>{topHit.title}</strong>
                  </div>
                  <span className={styles.topHitRating}>
                    {topHit.rating.percentage}%
                    <small>{topHit.rating.label}</small>
                  </span>
                </Link>
              )}

              <footer className={styles.cardFooter}>
                <span className={styles.titleCount}>
                  <strong>{catalog.length}</strong>{' '}
                  {catalog.length === 1 ? 'title' : 'titles'} available
                </span>
                <Link
                  to={`/store/publishers/${publisher.slug}`}
                  className={styles.catalogButton}
                >
                  View catalog
                  <FiArrowRight aria-hidden='true' />
                </Link>
              </footer>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default PublisherPage;
