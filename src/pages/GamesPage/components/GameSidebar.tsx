import { AiFillTrophy } from 'react-icons/ai';
import { FiCheck, FiMonitor } from 'react-icons/fi';

import type { Game } from '../../../types/game';
import styles from '../GamesPage.module.css';
import { getFeatureIcon } from './featureIcons';

interface GameSidebarProps {
  game: Game;
}

function GameSidebar({ game }: GameSidebarProps) {
  return (
    <>
      <div className={styles.playerCard}>
        <div className={styles.playerStatus} />
        <div className={styles.playerInfo}>
          <strong>112,480 In-Game</strong>
          <span>Active Players on Playzone Network</span>
        </div>
        <div className={styles.playerChart}>
          <svg viewBox="0 0 100 35" preserveAspectRatio="none">
            <path
              d="M0 23 C15 5, 20 30, 36 17 S57 5, 69 20 S85 0, 100 12"
              fill="none"
              stroke="var(--tertiary)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      <div className={styles.featuresCard}>
        <h3>Game Features</h3>
        <div className={styles.featuresList}>
          {game.features.map((feature) => {
            const Icon = getFeatureIcon(feature.icon);

            return (
              <div key={feature.id} className={styles.featureItem}>
                <Icon style={{ color: feature.color }} aria-hidden="true" />
                <span>{feature.title}</span>
              </div>
            );
          })}
          <div className={styles.featureItem}>
            <FiMonitor aria-hidden="true" />
            <span>Full Controller Support</span>
          </div>
          <div className={styles.featureItem}>
            <AiFillTrophy aria-hidden="true" />
            <span>Steam Achievements</span>
          </div>
        </div>
      </div>

      <div className={styles.languagesCard}>
        <div className={styles.languagesSection}>
          <h4>SUPPORTED LANGUAGES</h4>
          {game.languages.length > 0 ? (
            <>
              <div className={styles.languageTable}>
                <div
                  className={`${styles.languageRow} ${styles.languageHeader}`}
                >
                  <span>Language</span>
                  <span>Audio</span>
                  <span>Subtitles</span>
                </div>
                {game.languages.map((language) => (
                  <div className={styles.languageRow} key={language.code}>
                    <span>{language.name}</span>
                    <span className={styles.languageSupport}>
                      {language.audio && <FiCheck aria-label="Supported" />}
                    </span>
                    <span className={styles.languageSupport}>
                      {language.subtitles && <FiCheck aria-label="Supported" />}
                    </span>
                  </div>
                ))}
              </div>
              <p className={styles.viewLanguages}>
                Showing all {game.languages.length} supported languages
              </p>
            </>
          ) : (
            <p className={styles.viewLanguages}>
              Language information is not available yet.
            </p>
          )}
        </div>
      </div>

      {game.contentRating && (
        <section className={styles.contentRatingCard}>
          <div className={styles.ratingMark}>
            <strong>{game.contentRating.rating}</strong>
            <span>{game.contentRating.organization}</span>
          </div>
          <div className={styles.ratingDetails}>
            <h2>Content Rating</h2>
            <p>{game.contentRating.description}</p>
            <div className={styles.ratingDescriptors}>
              {game.contentRating.descriptors.map((descriptor) => (
                <span key={descriptor}>{descriptor}</span>
              ))}
            </div>
          </div>
          <span className={styles.minimumAge}>
            {game.contentRating.minimumAge}+
          </span>
        </section>
      )}
    </>
  );
}

export default GameSidebar;
