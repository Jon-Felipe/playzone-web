export type GameStatus = 'draft' | 'published' | 'archived';

export interface ApiGame {
  id: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  description: string;
  developer: string;
  releaseDate: string;
  enhancedYear?: number | null;
  coverImage: string;
  trailerUrl?: string | null;
  status: GameStatus;
  publisherId?: string;
  publisher?: {
    id: string;
    name: string;
    slug?: string;
  } | null;
  genres?: GenreOption[];
  tags?: TagOption[];
  editions?: ApiGameEdition[];
  gallery?: ApiGameGalleryItem[];
  features?: ApiGameFeature[];
  languages?: ApiGameLanguage[];
  contentRating?: ApiContentRating | null;
  systemRequirements?: ApiSystemRequirement[];
  rating?: {
    label: string;
    percentage: number;
  } | null;
  reviewCount?: number;
  reviewScore?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiGameEdition {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  currency: string;
  includedContent: string[];
  discountPercentage?: number;
  isActive?: boolean;
}

export interface ApiGameGalleryItem {
  id: string;
  src: string;
  alt: string;
  type: 'image' | 'video';
}

export interface ApiGameFeature {
  id: string;
  title: string;
  description: string;
  icon?: string | null;
  color?: string | null;
}

export interface ApiGameLanguage {
  languageCode?: string;
  code?: string;
  name?: string;
  audio: boolean;
  subtitles: boolean;
  interface: boolean;
  language?: {
    code: string;
    name: string;
  };
}

export interface ApiContentRating {
  organization: 'ESRB' | 'PEGI';
  rating: string;
  minimumAge: number;
  descriptors: string[];
  description?: string;
}

export interface ApiSystemRequirement {
  level: RequirementLevel;
  operatingSystem: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
  directX?: string;
}

export interface StandardEditionSummary {
  id: string;
  slug: 'standard';
  name: string;
  price: number;
  originalPrice: number;
  currency: string;
  discountPercentage: number;
}

export interface GameListItem {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  description: string;
  developer: string;
  releaseDate: string;
  enhancedYear: number | null;
  coverImage: string;
  status: 'published';
  publisherId: string;
  createdAt: string;
  updatedAt: string;
  standardEdition: StandardEditionSummary | null;
}

export interface GamesQuery {
  search?: string;
  page?: number;
  limit?: number;
  sort?: 'asc' | 'desc';
}

export interface GamesResponse {
  items: GameListItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GenreOption {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  icon: string | null;
  accentColor: string | null;
}

export interface TagOption {
  id: string;
  name: string;
  slug: string;
}

export interface LanguageOption {
  code: string;
  name: string;
}

export interface GameEditionInput {
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  currency: string;
  includedContent: string[];
  isActive: boolean;
}

export interface GameFeatureInput {
  title: string;
  description: string;
  icon?: string;
  color?: string;
  position: number;
}

export interface GameLanguageInput {
  languageCode: string;
  audio: boolean;
  subtitles: boolean;
  interface: boolean;
}

export interface ContentRatingInput {
  organization: 'ESRB' | 'PEGI';
  rating: string;
  minimumAge: number;
  descriptors: string[];
  description?: string;
}

export type RequirementLevel =
  | 'minimum'
  | 'recommended'
  | 'ray-tracing-ultra';

export interface GameSystemRequirementInput {
  level: RequirementLevel;
  operatingSystem: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
  directX?: string;
}

export interface CreateGameInput {
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  developer: string;
  releaseDate: string;
  enhancedYear?: number;
  coverImage: string;
  status: GameStatus;
  genreIds?: string[];
  tagIds?: string[];
  editions?: GameEditionInput[];
  features?: GameFeatureInput[];
  languages?: GameLanguageInput[];
  contentRating?: ContentRatingInput | null;
  systemRequirements?: GameSystemRequirementInput[];
}
