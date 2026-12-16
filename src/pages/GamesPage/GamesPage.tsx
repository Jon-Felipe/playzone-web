import { useState } from 'react';
import { Link, useParams } from 'react-router';

// components
import GameDetails from './components/GameDetails';
import GameGallery from './components/GameGallery';
import GameHeader from './components/GameHeader';
import GameSidebar from './components/GameSidebar';
import PurchaseCard from './components/PurchaseCard';
import SystemRequirementsSection from './components/SystemRequirements';

import { useGetGameBySlugQuery } from '../../features/games/gamesApi';
import type {
  ApiGame,
  ApiSystemRequirement,
} from '../../features/games/gamesTypes';
import { getDefaultEdition } from '../../extras/helpers';
import useAddToCart from '../../hooks/useAddToCart';
import type {
  Game,
  GameEdition,
  SystemRequirementProfile,
  SystemRequirements as GameSystemRequirements,
} from '../../types/game';
import styles from './GamesPage.module.css';

interface GamePageContentProps {
  game: Game;
}

function toSystemRequirements(
  requirements: ApiSystemRequirement[] | undefined,
): GameSystemRequirements | undefined {
  if (!requirements?.length) return undefined;

  const profiles = Object.fromEntries(
    requirements.map((requirement) => [
      requirement.level,
      {
        ...requirement,
        directX: requirement.directX ?? 'Not specified',
      } satisfies SystemRequirementProfile,
    ]),
  ) as Record<ApiSystemRequirement['level'], SystemRequirementProfile>;

  if (!profiles.minimum) return undefined;

  return {
    minimum: profiles.minimum,
    recommended: profiles.recommended ?? profiles.minimum,
    rayTracingUltra:
      profiles['ray-tracing-ultra'] ?? profiles.recommended ?? profiles.minimum,
  };
}

function toGame(game: ApiGame): Game {
  const genres = game.genres ?? [];
  const activeEditions = (game.editions ?? []).filter(
    (edition) => edition.isActive !== false,
  );

  return {
    id: game.id,
    slug: game.slug,
    title: game.title,
    subtitle: game.subtitle ?? undefined,
    developer: game.developer,
    publisherId: game.publisherId ?? game.publisher?.id ?? '',
    publisherName: game.publisher?.name,
    releaseDate: game.releaseDate.slice(0, 10),
    enhancedYear: game.enhancedYear ?? undefined,
    genreIds: genres.map((genre) => genre.slug),
    genreNames: genres.map((genre) => genre.name),
    tags: (game.tags ?? []).map((tag) => tag.name),
    rating: game.rating ?? { label: 'Not rated', percentage: 0 },
    reviewCount: game.reviewCount ?? 0,
    reviewScore: game.reviewScore ?? 0,
    description: game.description,
    coverImage: game.coverImage,
    trailerUrl: game.trailerUrl ?? undefined,
    gallery: game.gallery ?? [],
    editions: activeEditions.map((edition) => ({
      id: edition.id,
      name: edition.name,
      description: edition.description,
      price: edition.price,
      originalPrice: edition.originalPrice,
      includedContent: edition.includedContent,
      discountPercentage: edition.discountPercentage ?? 0,
    })),
    features: (game.features ?? []).map((feature) => ({
      id: feature.id,
      title: feature.title,
      description: feature.description,
      icon: feature.icon ?? 'sparkles',
      color: feature.color ?? undefined,
    })),
    languages: (game.languages ?? []).map((language) => ({
      code:
        language.code ?? language.languageCode ?? language.language?.code ?? '',
      name:
        language.name ?? language.language?.name ?? language.languageCode ?? '',
      audio: language.audio,
      subtitles: language.subtitles,
      interface: language.interface,
    })),
    contentRating: game.contentRating
      ? {
          ...game.contentRating,
          description: game.contentRating.description ?? '',
        }
      : undefined,
    systemRequirements: toSystemRequirements(game.systemRequirements),
  };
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

  return <GamePageContent key={apiGame.id} game={toGame(apiGame)} />;
}

export default GamesPage;
