import { FiZap } from 'react-icons/fi';

import type { Game, GameEdition } from '../../../types/game';
import styles from '../GamesPage.module.css';
import { getFeatureIcon } from './featureIcons';

interface GameDetailsProps {
  game: Game;
  edition: GameEdition;
}

function GameDetails({ game, edition }: GameDetailsProps) {
  return (
    <>
      <section className={styles.aboutSection}>
        <h2 className={styles.sectionTitle}>
          ABOUT THE {edition.name.toUpperCase()}
        </h2>

        <p className={styles.description}>
          <strong>{game.title}</strong> {game.description}
          {edition.includedContent.length > 1 && (
            <>
              {' '}
              Experience the complete edition, including{' '}
              <strong className={styles.highlight}>
                {edition.includedContent.slice(1).join(' and ')}
              </strong>
              .
            </>
          )}
        </p>

        <div className={styles.includedContent}>
          <h3>{edition.name.toUpperCase()} INCLUDES</h3>
          <div className={styles.includedItems}>
            {edition.includedContent.map((item) => (
              <div key={item} className={styles.includedItem}>
                <FiZap aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.commonFeatures}>
        <div className={styles.commonFeaturesHeader}>
          <span>KEY EXPERIENCES</span>
          <h2>Game Features</h2>
        </div>

        <div className={styles.commonFeaturesGrid}>
          {game.features.map((feature) => {
            const Icon = getFeatureIcon(feature.icon);

            return (
              <article className={styles.featureCard} key={feature.id}>
                <div
                  className={styles.featureIcon}
                  style={{
                    color: feature.color,
                    backgroundColor: feature.color
                      ? `${feature.color}20`
                      : undefined,
                  }}
                >
                  <Icon aria-hidden="true" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default GameDetails;
