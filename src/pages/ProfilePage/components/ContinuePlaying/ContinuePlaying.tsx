import { FaCloud, FaEllipsisV, FaPlay } from 'react-icons/fa';

import ProgressBar from '../../../../components/ProgressBar/ProgressBar';
import { dummyGames } from '../../../../extras/dummy_data';
import styles from './ContinuePlaying.module.css';

const games = [
  {
    id: 1,
    name: 'Cyberpunk 2077',
    genre: ['RPG', 'Action'],
    hours: 120,
    lastPlayed: 'today',
    progress: 75,
    progressLabel: 'Story Progress',
    image: dummyGames[0].coverImage,
  },
  {
    id: 2,
    name: 'The Witcher 3',
    genre: ['RPG', 'Adventure'],
    hours: 200,
    lastPlayed: 'yesterday',
    progress: 90,
    progressLabel: 'Story Progress',
    image: dummyGames[1].coverImage,
  },
  {
    id: 3,
    name: 'Minecraft',
    genre: ['Sandbox', 'Survival'],
    hours: 350,
    lastPlayed: 'last week',
    progress: 50,
    progressLabel: 'Completion',
    image: dummyGames[2].coverImage,
  },
];

function ContinuePlaying() {
  return (
    <section className={styles.continueSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.headingGroup}>
          <h2>Continue Playing</h2>
          <span className={styles.countBadge}>3 In Progress</span>
        </div>
        <span className={styles.viewLink}>View History →</span>
      </div>

      <div className={styles.gameList}>
        {games.map((game) => (
          <article className={styles.gameCard} key={game.id}>
            <div className={styles.gameImageWrapper}>
              <img src={game.image} alt={game.name} />
              <span className={styles.syncedBadge}>
                <span /> SYNCED
              </span>
            </div>

            <div className={styles.gameDetails}>
              <div className={styles.gameTitleRow}>
                <h3>{game.name}</h3>
                <FaCloud className={styles.cloudIcon} />
              </div>
              <div className={styles.genreList}>
                {game.genre.map((genre) => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>
              <p className={styles.gameMeta}>
                {game.hours} hours played • Last played {game.lastPlayed}
              </p>
              <div className={styles.progressInfo}>
                <span>{game.progressLabel}</span>
                <strong>{game.progress}%</strong>
              </div>
              <ProgressBar
                value={game.progress}
                label={`${game.name} ${game.progressLabel}`}
                className={styles.progressBar}
              />
            </div>

            <div className={styles.gameActions}>
              <button type='button' className={styles.resumeButton}>
                <FaPlay aria-hidden='true' />
                Resume Game
              </button>
              <button
                type='button'
                className={styles.moreButton}
                aria-label={`More options for ${game.name}`}
              >
                <FaEllipsisV aria-hidden='true' />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ContinuePlaying;
