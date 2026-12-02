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

import { dummyGames } from '../../extras/dummy_data';
import { gameGenres } from '../../extras/genres';
import type { GameGenre } from '../../types/game';
import styles from './GenresPage.module.css';

const genreIcons = {
  swords: GiCrossedSwords,
  compass: FiCompass,
  flag: FiFlag,
  target: FiTarget,
  simulation: FiMonitor,
  grid: FiGrid,
};

function getGenreTitleCount(genre: GameGenre) {
  return dummyGames.filter((game) => game.genreIds.includes(genre.id)).length;
}

function GenresPage() {
  const activeGenres = gameGenres.filter((genre) =>
    dummyGames.some((game) => game.genreIds.includes(genre.id)),
  );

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
            {activeGenres.length} genres
          </span>
        </div>
      </header>

      <section className={styles.genreGrid} aria-label='Game genres'>
        {activeGenres.map((genre) => {
          const GenreIcon = genreIcons[genre.icon];
          const titleCount = getGenreTitleCount(genre);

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
                <img
                  src={genre.image}
                  alt={genre.name}
                  className={styles.genreImage}
                />
                <div className={styles.imageOverlay} />
                <span className={styles.titleCount}>
                  {titleCount} {titleCount === 1 ? 'title' : 'titles'}
                </span>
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
