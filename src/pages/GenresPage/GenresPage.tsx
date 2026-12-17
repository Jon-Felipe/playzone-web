import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import {
  FiArrowRight,
  FiCompass,
  FiFlag,
  FiGrid,
  FiMonitor,
  FiTarget,
} from 'react-icons/fi';
import { GiCrossedSwords } from 'react-icons/gi';

import { useGetGenresQuery } from '../../features/games/gamesApi';
import styles from './GenresPage.module.css';

const genreIcons: Record<string, typeof FiGrid> = {
  action: GiCrossedSwords,
  adventure: FiCompass,
  racing: FiFlag,
  shooter: FiTarget,
  simulation: FiMonitor,
  strategy: FiGrid,
};

function GenresPage() {
  const { data: genres = [], isLoading, isError, refetch } =
    useGetGenresQuery();

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <span className={styles.eyebrow}>FIND YOUR NEXT WORLD</span>
        <div className={styles.headingRow}>
          <div>
            <h1>Browse by Genre</h1>
            <p>
              Explore every kind of adventure, from story-rich worlds to
              pulse-pounding competition.
            </p>
          </div>
          <span className={styles.genreCount}>
            {genres.length} genres
          </span>
        </div>
      </header>

      <section className={styles.genreGrid} aria-label='Game genres'>
        {isLoading && (
          <div className={styles.emptyState} role='status'>
            <h2>Loading genres...</h2>
          </div>
        )}

        {isError && (
          <div className={styles.emptyState} role='alert'>
            <h2>Unable to load genres</h2>
            <p>Please try again in a moment.</p>
            <button type='button' onClick={() => refetch()}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && !isError && genres.map((genre) => {
          const GenreIcon = genreIcons[genre.slug] ?? FiGrid;

          return (
            <article
              className={styles.genreCard}
              key={genre.id}
              style={
                {
                  '--genre-accent': genre.accentColor ?? 'var(--primary)',
                } as CSSProperties
              }
            >
              <div className={styles.imageWrapper}>
                {genre.image && (
                  <img
                    src={genre.image}
                    alt={genre.name}
                    className={styles.genreImage}
                  />
                )}
                <div className={styles.imageOverlay} />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.titleRow}>
                  <h2>{genre.name}</h2>
                  <span className={styles.genreIcon} aria-hidden='true'>
                    <GenreIcon />
                  </span>
                </div>

                <p className={styles.description}>{genre.description}</p>

                <Link
                  to={`/store/genres/${genre.slug}`}
                  className={styles.browseButton}
                >
                  Browse {genre.name}
                  <FiArrowRight aria-hidden='true' />
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default GenresPage;
