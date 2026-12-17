import type { Game, GameEdition } from '../types/game';

const TAX_RATE = 0.08;
const XP_PER_DOLLAR = 10;

// all prices are integer cents
export function getOrderTotals(lines: { edition: GameEdition }[]) {
  const subtotal = lines.reduce((total, line) => total + line.edition.price, 0);
  const tax = Math.round(subtotal * TAX_RATE);

  return {
    itemCount: lines.length,
    subtotal,
    tax,
    total: subtotal + tax,
    xp: Math.floor((subtotal / 100) * XP_PER_DOLLAR),
  };
}

const releaseDateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function getDefaultEdition(game: Game) {
  return (
    game.editions.find((edition) => edition.slug === 'standard') ??
    game.editions[0]
  );
}

export function getGamePricing(game: Game) {
  const edition = getDefaultEdition(game);
  const price = edition?.price ?? game.standardEdition?.price;

  return {
    price,
    discount:
      edition?.discountPercentage ??
      game.standardEdition?.discountPercentage ??
      0,
    originalPrice:
      edition?.originalPrice ?? game.standardEdition?.originalPrice ?? price ?? 0,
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

export function formatPrice(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}

export function getDiscount(edition: GameEdition) {
  if (edition.originalPrice <= edition.price) {
    return 0;
  }

  return Math.round(
    ((edition.originalPrice - edition.price) / edition.originalPrice) * 100,
  );
}
