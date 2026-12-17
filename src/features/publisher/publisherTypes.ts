import type { AuthUser } from '../auth/authTypes';

export interface Publisher {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
  tags: string[];
  accentColor: string | null;
  foundedYear: number | null;
  website: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublishersQuery {
  search?: string;
  page?: number;
  limit?: number;
  sort?: 'asc' | 'desc';
}

export interface PublisherListItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
  tags: string[];
  accentColor: string | null;
  foundedYear: number | null;
  website: string | null;
  createdAt: string;
  updatedAt: string;
  publishedGameCount: number;
}

export interface PublishersResponse {
  items: PublisherListItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreatePublisherRequest {
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
  tags: string[];
  accentColor?: string;
  foundedYear?: number;
  website?: string;
}

export interface CreatePublisherResponse {
  publisher: Publisher;
  user: AuthUser;
}
