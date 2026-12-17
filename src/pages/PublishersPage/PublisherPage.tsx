import { useState } from 'react';
import type { CSSProperties } from 'react';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router';

import Pagination from '../../components/Pagination/Pagination';
import { useGetPublishersQuery } from '../../features/publisher/publisherApi';
import styles from './PublisherPage.module.css';

function getInitials(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function PublisherPage() {
  const [page, setPage] = useState(1);
  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetPublishersQuery({ page, limit: 6, sort: 'asc' });
  const publishers = response?.items ?? [];
  const firstPublisher =
    response && response.total > 0
      ? (response.page - 1) * response.limit + 1
      : 0;
  const lastPublisher = firstPublisher + publishers.length - 1;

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
            {response?.total ?? 0} publishers
          </span>
        </div>
      </header>

      <section className={styles.publisherGrid} aria-label='Game publishers'>
        {isLoading && (
          <div className={styles.emptyState} role='status'>
            <h2>Loading publishers...</h2>
          </div>
        )}

        {isError && (
          <div className={styles.emptyState} role='alert'>
            <h2>Unable to load publishers</h2>
            <p>The publisher directory is temporarily unavailable.</p>
            <button type='button' onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && !isError && publishers.map((publisher) => (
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
                  {publisher.image ? (
                    <img
                      className={styles.avatar}
                      src={publisher.image}
                      alt=''
                    />
                  ) : (
                    <span className={styles.avatar} aria-hidden='true'>
                      {getInitials(publisher.name)}
                    </span>
                  )}
                  <div className={styles.publisherHeading}>
                    <h2>{publisher.name}</h2>
                    <span className={styles.location}>
                      <FiMapPin aria-hidden='true' />
                      {publisher.location}
                    </span>
                  </div>
                </div>

              </div>

              <div className={styles.tags}>
                {publisher.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <p className={styles.description}>{publisher.description}</p>

              <footer className={styles.cardFooter}>
                <span className={styles.titleCount}>
                  <strong>{publisher.publishedGameCount}</strong>{' '}
                  {publisher.publishedGameCount === 1 ? 'title' : 'titles'}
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
          ))}
      </section>

      <Pagination
        currentPage={response?.page ?? page}
        totalPages={response?.totalPages ?? 0}
        firstItem={firstPublisher}
        lastItem={Math.max(lastPublisher, 0)}
        totalItems={response?.total ?? 0}
        itemLabel='publishers'
        disabled={isFetching}
        onPageChange={setPage}
      />
    </main>
  );
}

export default PublisherPage;
