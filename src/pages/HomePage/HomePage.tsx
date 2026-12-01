import FeaturedSpotlight from './components/FeaturedSpotlight/FeaturedSpotlight';
import PopularGames from './components/PopularGames/PopularGames';
import PublisherSpotlight from './components/PublisherSpotlight/PublisherSpotlight';
import TrendingGames from './components/TrendingGames/TrendingGames';
import styles from './HomePage.module.css';

function HomePage() {
  return (
    <div className={styles.page}>
      <FeaturedSpotlight />
      <PublisherSpotlight />
      <PopularGames />
      <TrendingGames />
    </div>
  );
}

export default HomePage;
