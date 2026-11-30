import type { CartItem } from '../features/cart/cartSlice';
import type { Game, GameEdition } from '../types/game';

const TAX_RATE = 0.08;
const XP_PER_DOLLAR = 10;

const roundToCents = (value: number) => Math.round(value * 100) / 100;

export function getOrderTotals(items: CartItem[]) {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = roundToCents(
    items.reduce((total, item) => total + item.price * item.quantity, 0),
  );
  const tax = roundToCents(subtotal * TAX_RATE);

  return {
    itemCount,
    subtotal,
    tax,
    total: roundToCents(subtotal + tax),
    xp: Math.floor(subtotal * XP_PER_DOLLAR),
  };
}

const releaseDateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function getGamePricing(game: Game) {
  const standardEdition = game.editions.find(
    (edition) => edition.id === 'standard',
  );

  const price = standardEdition?.price ?? 0;

  return {
    editionId: standardEdition?.id ?? 'standard',
    price,
    discount: standardEdition?.discountPercentage ?? 0,
    originalPrice: standardEdition?.originalPrice ?? price,
  };
}

export function formatReleaseDate(releaseDate: string) {
  return releaseDateFormatter.format(new Date(`${releaseDate}T00:00:00Z`));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function getDiscount(edition: GameEdition) {
  if (edition.originalPrice <= edition.price) {
    return 0;
  }

  return Math.round(
    ((edition.originalPrice - edition.price) / edition.originalPrice) * 100,
  );
}
