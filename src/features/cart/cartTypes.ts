export interface CartApiGame {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
}

export interface CartApiEdition {
  id: string;
  slug: string;
  name: string;
  includedContent: string[];
  price: number;
  originalPrice: number;
  currency: string;
  discountPercentage: number;
}

export interface CartApiItem {
  id: string;
  quantity: number;
  game: CartApiGame;
  edition: CartApiEdition;
  isAvailable: boolean;
  availabilityReason: string | null;
}

export interface ApiCart {
  id: string;
  revision: number;
  items: CartApiItem[];
  currency: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  updatedAt: string;
}

export interface AddCartItemRequest {
  gameEditionId: string;
  quantity: number;
}

export interface MergeCartRequest {
  items: AddCartItemRequest[];
}

