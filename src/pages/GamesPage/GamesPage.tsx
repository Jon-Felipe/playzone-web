import { useState } from 'react';
import { Link, useParams } from 'react-router';

// components
import GameDetails from './components/GameDetails';
import GameGallery from './components/GameGallery';
import GameHeader from './components/GameHeader';
import GameSidebar from './components/GameSidebar';
import PurchaseCard from './components/PurchaseCard';
import SystemRequirements from './components/SystemRequirements';

// extras
import { games } from '../../extras/dummy_data';
import useAddToCart from '../../hooks/useAddToCart';
import type { Game, GameEdition } from '../../types/game';
import styles from './GamesPage.module.css';

interface GamePageContentProps {
  game: Game;
}

function GamePageContent({ game }: GamePageContentProps) {
  const defaultEdition =
    game.editions.find((edition) => edition.id === 'standard') ??
    game.editions[0];
  const [edition, setEdition] = useState<GameEdition>(defaultEdition);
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
            <GameDetails game={game} edition={edition} />
            <SystemRequirements requirements={game.systemRequirements} />
          </div>

          <aside className={styles.sidebar}>
            <PurchaseCard
              game={game}
              edition={edition}
              onEditionChange={setEdition}
              onAddToCart={(selectedEdition) =>
                addToCart(game, selectedEdition)
              }
            />
            <GameSidebar game={game} />
          </aside>
        </div>
      </div>
    </div>
  );
}

function GamesPage() {
  const { id } = useParams();
  const game = games.find((item) => item.id === id);

  if (!game) {
    return (
      <div className={styles.notFound}>
        <span>GAME NOT FOUND</span>
        <h1>That game is not in our catalog.</h1>
        <p>The link may be outdated, or the game ID may be incorrect.</p>
        <Link to='/store'>Browse all games</Link>
      </div>
    );
  }

  return <GamePageContent key={game.id} game={game} />;
}

export default GamesPage;
