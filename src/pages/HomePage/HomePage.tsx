import { apiGameListItemToGame } from '../../features/games/gameMappers';
import { useGetGamesQuery } from '../../features/games/gamesApi';
import FeaturedSpotlight from './components/FeaturedSpotlight/FeaturedSpotlight';
import PopularGames from './components/PopularGames/PopularGames';
import PublisherSpotlight from './components/PublisherSpotlight/PublisherSpotlight';
import TrendingGames from './components/TrendingGames/TrendingGames';
import styles from './HomePage.module.css';

function HomePage() {
  const { data: response, isLoading, isError, refetch } = useGetGamesQuery();
  const games = (response?.items ?? []).map(apiGameListItemToGame);

  if (isLoading) {
    return (
      <div className={styles.status} role='status' aria-live='polite'>
        <span>HOME CATALOG</span>
        <h1>Loading games...</h1>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.status} role='alert'>
        <span>CATALOG UNAVAILABLE</span>
        <h1>Unable to load games</h1>
        <p>The storefront is temporarily unavailable. Please try again.</p>
        <button type='button' onClick={() => refetch()}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <FeaturedSpotlight games={games} />
      <PublisherSpotlight />
      <PopularGames games={games} />
      <TrendingGames games={games} />
    </div>
  );
}

export default HomePage;
