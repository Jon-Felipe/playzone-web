import { useState } from 'react';
import { Link, useParams } from 'react-router';

// components
import GameDetails from './components/GameDetails';
import GameGallery from './components/GameGallery';
import GameHeader from './components/GameHeader';
import GameSidebar from './components/GameSidebar';
import PurchaseCard from './components/PurchaseCard';
import SystemRequirementsSection from './components/SystemRequirements';

import { apiGameToGame } from '../../features/games/gameMappers';
import { useGetGameBySlugQuery } from '../../features/games/gamesApi';
import { getDefaultEdition } from '../../extras/helpers';
import useAddToCart from '../../hooks/useAddToCart';
import type { Game, GameEdition } from '../../types/game';
import styles from './GamesPage.module.css';

interface GamePageContentProps {
  game: Game;
}

function GamePageContent({ game }: GamePageContentProps) {
  const [edition, setEdition] = useState<GameEdition | undefined>(() =>
    getDefaultEdition(game),
  );
  const addToCart = useAddToCart();

  return (
    <div className={styles.page}>
      <div
        className={styles.coverImage}
        style={{ backgroundImage: `url(${game.coverImage})` }}
      />
      <div className={styles.coverOverlay} />

      <div className={styles.overview}>
        <GameHeader game={game} />

        <div className={styles.layout}>
          <div className={styles.mainColumn}>
            <GameGallery game={game} />
            {edition && <GameDetails game={game} edition={edition} />}
            {game.systemRequirements && (
              <SystemRequirementsSection
                requirements={game.systemRequirements}
              />
            )}
          </div>

          <aside className={styles.sidebar}>
            {edition && (
              <PurchaseCard
                game={game}
                edition={edition}
                onEditionChange={setEdition}
                onAddToCart={(selectedEdition) =>
                  addToCart(game, selectedEdition)
                }
              />
            )}
            <GameSidebar game={game} />
          </aside>
        </div>
      </div>
    </div>
  );
}

function GamesPage() {
  const { slug = '' } = useParams();
  const {
    data: apiGame,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetGameBySlugQuery(slug, { skip: !slug });

  if (isLoading || isFetching) {
    return (
      <div className={styles.notFound} role='status' aria-live='polite'>
        <span>LOADING GAME</span>
        <h1>Fetching game details...</h1>
        <p>Please wait while we load the latest catalog information.</p>
      </div>
    );
  }

  const isNotFound =
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    error.status === 404;

  if (isError || !apiGame) {
    return (
      <div className={styles.notFound} role='alert'>
        <span>{isNotFound ? 'GAME NOT FOUND' : 'UNABLE TO LOAD GAME'}</span>
        <h1>
          {isNotFound
            ? 'That game is not in our catalog.'
            : 'We could not load this game.'}
        </h1>
        <p>
          {isNotFound
            ? 'The link may be outdated, or the game slug may be incorrect.'
            : 'Please check your connection and try again.'}
        </p>
        <Link to='/store'>Browse all games</Link>
      </div>
    );
  }

  return <GamePageContent key={apiGame.id} game={apiGameToGame(apiGame)} />;
}

export default GamesPage;
