export type GameStatus = 'draft' | 'published' | 'archived';

export interface ApiGame {
  id: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  description: string;
  developer: string;
  releaseDate: string;
  coverImage: string;
  status: GameStatus;
  createdAt: string;
  updatedAt: string;
}

export interface GamesQuery {
  search?: string;
  page?: number;
  limit?: number;
  sort?: 'asc' | 'desc';
}

export interface GamesResponse {
  items: ApiGame[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
