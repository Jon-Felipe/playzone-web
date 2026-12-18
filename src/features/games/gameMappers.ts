import type {
  Game,
  SystemRequirementProfile,
  SystemRequirements,
} from '../../types/game';
import type {
  ApiGame,
  ApiSystemRequirement,
  GameListItem,
} from './gamesTypes';

function toSystemRequirements(
  requirements: ApiSystemRequirement[] | undefined,
): SystemRequirements | undefined {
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

export function apiGameToGame(game: ApiGame): Game {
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
      slug: edition.slug,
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

export function apiGameListItemToGame(game: GameListItem): Game {
  return {
    id: game.id,
    slug: game.slug,
    title: game.title,
    subtitle: game.subtitle ?? undefined,
    developer: game.developer,
    publisherId: game.publisherId,
    releaseDate: game.releaseDate.slice(0, 10),
    enhancedYear: game.enhancedYear ?? undefined,
    genreIds: [],
    tags: [],
    rating: { label: 'Not rated', percentage: 0 },
    reviewCount: 0,
    reviewScore: 0,
    description: game.description,
    coverImage: game.coverImage,
    gallery: [],
    editions: game.standardEdition
      ? [
          {
            ...game.standardEdition,
            description: '',
            includedContent: [],
          },
        ]
      : [],
    features: [],
    languages: [],
    standardEdition: game.standardEdition ?? undefined,
  };
}
