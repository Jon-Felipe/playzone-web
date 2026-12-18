export type GameGenreId =
  | 'action-rpg'
  | 'adventure'
  | 'racing'
  | 'shooter'
  | 'simulation'
  | 'strategy'
  | (string & {});

export interface GameGenre {
  id: GameGenreId;
  slug: GameGenreId;
  name: string;
  description: string;
  image: string;
  icon: 'swords' | 'compass' | 'flag' | 'target' | 'simulation' | 'grid';
  accentColor?: string;
}

export type PublisherId =
  | 'nova-forge'
  | 'northstar-games'
  | 'vela-interactive'
  | 'black-ridge-publishing'
  | 'turbo-works'
  | 'emberline-studios'
  | (string & {});

export interface Publisher {
  id: PublisherId;
  slug: PublisherId;
  name: string;
  description: string;
  image: string;
  location: string;
  tags: string[];
  accentColor?: string;
  foundedYear?: number;
  website?: string;
}

export interface Game {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  developer: string;
  publisherId: PublisherId;
  releaseDate: string;
  enhancedYear?: number;
  genreIds: GameGenreId[];
  genreNames?: string[];
  tags: string[];
  rating: ReviewRating;
  reviewCount: number;
  reviewScore: number;
  description: string;
  coverImage: string;
  trailerUrl?: string;
  gallery: GalleryImage[];
  editions: GameEdition[];
  features: GameFeature[];
  languages: SupportedLanguage[];
  contentRating?: ContentRating;
  systemRequirements?: SystemRequirements;
  publisherName?: string;
  standardEdition?: StandardEditionSummary;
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

export interface ReviewRating {
  label: string;
  percentage: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  type: 'image' | 'video';
}

export interface GameEdition {
  id: string;
  slug: string;
  name: string;
  description: string;
  // integer cents
  price: number;
  originalPrice: number;
  includedContent: string[];
  discountPercentage: number;
}

// all amounts are integer cents
export interface Pricing {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'ZAR';
}

export interface Promotion {
  active: boolean;
  discountPercentage: number;
  expiresAt?: string;
  label: string;
}

export interface GameFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  color?: string;
}

export interface Expansion {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  characters: string[];
}

export interface SupportedLanguage {
  code: string;
  name: string;
  audio: boolean;
  subtitles: boolean;
  interface: boolean;
}

export type RequirementLevel = 'minimum' | 'recommended' | 'ray-tracing-ultra';

export interface SystemRequirementProfile {
  level: RequirementLevel;
  operatingSystem: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
  directX: string;
}

export interface SystemRequirements {
  minimum: SystemRequirementProfile;
  recommended: SystemRequirementProfile;
  rayTracingUltra: SystemRequirementProfile;
}

export interface ContentRating {
  organization: 'ESRB' | 'PEGI';
  rating: string;
  minimumAge: number;
  descriptors: string[];
  description: string;
}
