import { useState } from 'react';
import { FaApple, FaLinux, FaWindows } from 'react-icons/fa';

// components
import GameCollection, {
  type GameCollectionView,
} from '../../components/GameCollection/GameCollection';
import FilterSection from '../../components/FilterSection/FilterSection';

// extras
import { dummyGames } from '../../extras/dummy_data';
import useToggleList from '../../hooks/useToggleList';
import styles from './StorePage.module.css';
import {
  FiSearch,
  FiChevronDown,
  FiGrid,
  FiList,
  FiX,
  FiSliders,
  FiChevronLeft,
  FiChevronRight,
  FiAlertCircle,
  FiRefreshCw,
} from 'react-icons/fi';
import { useGetGamesQuery } from '../../features/games/gamesApi';
import type { ApiGame } from '../../features/games/gamesTypes';
import type { Game } from '../../types/game';

const fallbackGame = dummyGames[0];

function toStoreGame(game: ApiGame): Game {
  return {
    ...fallbackGame,
    id: game.id,
    title: game.title,
    subtitle: game.subtitle ?? 'A new gaming experience',
    developer: game.developer,
    releaseDate: game.releaseDate.slice(0, 10),
    description: game.description,
    coverImage: game.coverImage,
  };
}

function StorePage() {
  const {
    items: filters,
    toggleItem: toggleActiveFilter,
    clearItems: clearFilters,
  } = useToggleList<string>();

  const {
    data: gamesResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetGamesQuery();

  const [view, setView] = useState<GameCollectionView>('grid');
  const games = gamesResponse?.items.map(toStoreGame) ?? [];
  const totalGames = gamesResponse?.total ?? 0;
  const firstGame =
    totalGames === 0
      ? 0
      : ((gamesResponse?.page ?? 1) - 1) * (gamesResponse?.limit ?? 0) + 1;
  const lastGame = Math.min(firstGame + games.length - 1, totalGames);

  return (
    <>
      <section className={styles.catalog}>
        {/* Top header */}
        <div className={styles.topSection}>
          <div className={styles.heading}>
            <div className={styles.breadcrumb}>
              <span>STOREFRONT</span>
              <span className={styles.slash}>/</span>
              <span>ALL CATALOG</span>
            </div>

            <h1>Browse All Titles</h1>
          </div>

          <div className={styles.stats}>
            <div className={styles.statCard}>
              <strong className={styles.blue}>3,480+</strong>
              <span>On Discount</span>
            </div>

            <div className={styles.statCard}>
              <strong className={styles.green}>98.2%</strong>
              <span>Delivery Speed</span>
            </div>

            <div className={styles.statCard}>
              <strong className={styles.purple}>8,910</strong>
              <span>Deck Verified</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div
          className={`${styles.toolbar} ${
            filters.length === 0 ? styles.standaloneToolbar : ''
          }`}
        >
          <div className={styles.searchBox}>
            <FiSearch />
            <span>Filter by name, tags, or publisher...</span>
          </div>

          <div className={styles.toolbarRight}>
            <div className={styles.sortBox}>
              <label htmlFor='store-sort'>Sort:</label>
              <select id='store-sort' defaultValue='popularity'>
                <option value='popularity'>Popularity: High to Low</option>
                <option value='newest'>Newest Releases</option>
                <option value='price-low'>Price: Low to High</option>
                <option value='price-high'>Price: High to Low</option>
                <option value='title-asc'>Title: A to Z</option>
                <option value='title-desc'>Title: Z to A</option>
              </select>
              <FiChevronDown aria-hidden='true' />
            </div>

            <div className={styles.viewToggle} aria-label='Catalog view'>
              <button
                type='button'
                className={`${styles.viewButton} ${
                  view === 'grid' ? styles.activeView : ''
                }`}
                aria-label='Grid view'
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <FiGrid aria-hidden='true' />
              </button>
              <button
                type='button'
                className={`${styles.viewButton} ${
                  view === 'list' ? styles.activeView : ''
                }`}
                aria-label='List view'
                aria-pressed={view === 'list'}
                onClick={() => setView('list')}
              >
                <FiList aria-hidden='true' />
              </button>
            </div>
          </div>
        </div>

        {/* Active filters */}
        {filters.length > 0 && (
          <div className={styles.filterBar}>
            <div className={styles.activeFilters}>
              <span className={styles.activeLabel}>ACTIVE:</span>

              {filters.map((filter) => (
                <div className={styles.filterChip} key={filter}>
                  {filter}
                  <button
                    type='button'
                    aria-label={`Remove filter ${filter}`}
                    onClick={() => toggleActiveFilter(filter)}
                  >
                    <FiX aria-hidden='true' />
                  </button>
                </div>
              ))}
            </div>

            <button
              type='button'
              className={styles.clearAll}
              onClick={clearFilters}
            >
              Clear All ({filters.length})
            </button>
          </div>
        )}
      </section>

      <div className={styles.mainContent}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeading}>
            <h2>
              <FiSliders /> Filters
            </h2>
            {filters.length > 0 && (
              <button type='button' onClick={clearFilters}>
                Reset
              </button>
            )}
          </div>

          <FilterSection
            title='Price Range'
            trailing={<span>$0 — $70</span>}
            collapsible={false}
          >
            <div className={styles.rangeTrack}>
              <div className={styles.rangeProgress} />
              <div className={styles.rangeThumb} />
            </div>

            <div className={styles.rangeLabels}>
              <span>Free</span>
              <span>$50</span>
              <span>$100+</span>
            </div>

            <div className={styles.filterOptions}>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Free to Play')}
                  onChange={() => toggleActiveFilter('Free to Play')}
                />{' '}
                Free to Play <span>1,120</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Under $10')}
                  onChange={() => toggleActiveFilter('Under $10')}
                />{' '}
                Under $10 <span>4,290</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Under $20')}
                  onChange={() => toggleActiveFilter('Under $20')}
                />{' '}
                Under $20 <span>7,810</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('On Sale Only')}
                  onChange={() => toggleActiveFilter('On Sale Only')}
                />
                On Sale Only <span>3,480</span>
              </label>
            </div>
          </FilterSection>

          <FilterSection title='Genre'>
            <div className={styles.filterOptions}>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Action')}
                  onChange={() => toggleActiveFilter('Action')}
                />{' '}
                Action <span>4,820</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Adventure')}
                  onChange={() => toggleActiveFilter('Adventure')}
                />{' '}
                Adventure <span>3,150</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('RPG')}
                  onChange={() => toggleActiveFilter('RPG')}
                />{' '}
                RPG <span>2,940</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Strategy')}
                  onChange={() => toggleActiveFilter('Strategy')}
                />{' '}
                Strategy <span>1,840</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Simulation')}
                  onChange={() => toggleActiveFilter('Simulation')}
                />{' '}
                Simulation <span>1,230</span>
              </label>
            </div>
          </FilterSection>

          <FilterSection title='Hardware & Features'>
            <div className={styles.filterOptions}>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Single Player')}
                  onChange={() => toggleActiveFilter('Single Player')}
                />{' '}
                Single Player <span>9,410</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Multiplayer')}
                  onChange={() => toggleActiveFilter('Multiplayer')}
                />{' '}
                Multiplayer <span>3,150</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('VR Support')}
                  onChange={() => toggleActiveFilter('VR Support')}
                />{' '}
                VR Support <span>590</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Controller Support')}
                  onChange={() => toggleActiveFilter('Controller Support')}
                />{' '}
                Controller Support <span>7,120</span>
              </label>
              <label>
                <input
                  type='checkbox'
                  checked={filters.includes('Ray Tracing')}
                  onChange={() => toggleActiveFilter('Ray Tracing')}
                />{' '}
                Ray Tracing <span>2,940</span>
              </label>
            </div>
          </FilterSection>

          <FilterSection title='Operating System'>
            <div className={styles.osOptions}>
              <button
                type='button'
                className={`${styles.osOption} ${filters.includes('Windows') ? styles.activeOsOption : ''}`}
                aria-pressed={filters.includes('Windows')}
                onClick={() => toggleActiveFilter('Windows')}
              >
                <FaWindows aria-hidden='true' />
                <span>Windows</span>
              </button>
              <button
                type='button'
                className={`${styles.osOption} ${filters.includes('macOS') ? styles.activeOsOption : ''}`}
                aria-pressed={filters.includes('macOS')}
                onClick={() => toggleActiveFilter('macOS')}
              >
                <FaApple aria-hidden='true' />
                <span>macOS</span>
              </button>
              <button
                type='button'
                className={`${styles.osOption} ${filters.includes('SteamOS/Linux') ? styles.activeOsOption : ''}`}
                aria-pressed={filters.includes('SteamOS/Linux')}
                onClick={() => toggleActiveFilter('SteamOS/Linux')}
              >
                <FaLinux aria-hidden='true' />
                <span>SteamOS/Linux</span>
              </button>
            </div>
          </FilterSection>
        </aside>

        <section className={styles.resultsSection}>
          <div className={styles.results}>
            <div className={styles.resultsHeader}>
              <p>
                Showing{' '}
                <strong>
                  {firstGame}–{lastGame}
                </strong>{' '}
                of <strong>{totalGames}</strong> matching titles
              </p>

              <div className={styles.liveStatus}>
                <span />
                Real-time cloud pricing updated
              </div>
            </div>

            {isLoading || isFetching ? (
              <div
                className={styles.requestState}
                role='status'
                aria-live='polite'
              >
                <FiRefreshCw
                  className={styles.loadingIcon}
                  aria-hidden='true'
                />
                <h2>Loading games</h2>
                <p>Fetching the latest titles for you...</p>
              </div>
            ) : isError ? (
              <div className={styles.requestState} role='alert'>
                <FiAlertCircle
                  className={styles.errorIcon}
                  aria-hidden='true'
                />
                <h2>Unable to load games</h2>
                <p>Please check your connection and try again.</p>
                <button
                  type='button'
                  className={styles.retryButton}
                  onClick={refetch}
                >
                  <FiRefreshCw aria-hidden='true' />
                  Try again
                </button>
              </div>
            ) : (
              <GameCollection
                games={games}
                view={view}
                className={styles.storeGameCollection}
              />
            )}
          </div>

          <div className={styles.pagination}>
            <div className={styles.info}>
              Showing{' '}
              <strong>
                {firstGame}–{lastGame}
              </strong>{' '}
              of <strong>{totalGames}</strong> games
            </div>

            <div className={styles.controls}>
              <button
                type='button'
                className={`${styles.navButton} ${styles.disabled}`}
                disabled
              >
                <FiChevronLeft aria-hidden='true' />
                <span>Prev</span>
              </button>

              <button
                type='button'
                className={`${styles.page} ${styles.active}`}
                aria-current='page'
              >
                1
              </button>
              <button type='button' className={styles.page}>
                2
              </button>
              <button type='button' className={styles.page}>
                3
              </button>
              <button type='button' className={styles.page}>
                4
              </button>

              <span className={styles.ellipsis}>...</span>

              <button type='button' className={styles.page}>
                120
              </button>

              <button type='button' className={styles.navButton}>
                <span>Next</span>
                <FiChevronRight aria-hidden='true' />
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default StorePage;
