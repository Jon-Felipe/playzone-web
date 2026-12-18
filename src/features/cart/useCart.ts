import { useAppSelector } from '../../app/hooks';
import { getOrderTotals } from '../../extras/helpers';
import type { Game, GameEdition } from '../../types/game';
import { useGetCartQuery } from './cartApi';
import { selectCartLines } from './cartSelectors';

export interface DisplayCartLine {
  cartItemId?: string;
  game: Game;
  edition: GameEdition;
  quantity: number;
  isAvailable: boolean;
  availabilityReason: string | null;
}

export function useCart() {
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const localLines = useAppSelector(selectCartLines);
  const {
    data: cart,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetCartQuery(undefined, { skip: !isLoggedIn });

  if (!isLoggedIn) {
    const totals = getOrderTotals(localLines);
    const lines: DisplayCartLine[] = localLines.map((line) => ({
      game: line.game,
      edition: line.edition,
      quantity: 1,
      isAvailable: true,
      availabilityReason: null,
    }));

    return {
      lines,
      itemCount: localLines.length,
      subtotal: totals.subtotal,
      tax: totals.tax,
      discount: totals.discount,
      hasUnavailableItems: false,
      total: totals.total,
      xp: totals.xp,
      isLoading: false,
      isFetching: false,
      isError: false,
      refetch,
    };
  }

  const lines: DisplayCartLine[] = (cart?.items ?? []).map((item) => ({
    cartItemId: item.id,
    game: {
      id: item.game.id,
      slug: item.game.slug,
      title: item.game.title,
      developer: '',
      publisherId: '',
      releaseDate: '',
      genreIds: [],
      tags: [],
      rating: { label: 'Not rated', percentage: 0 },
      reviewCount: 0,
      reviewScore: 0,
      description: '',
      coverImage: item.game.coverImage,
      gallery: [],
      editions: [],
      features: [],
      languages: [],
    },
    edition: {
      id: item.edition.id,
      slug: item.edition.slug,
      name: item.edition.name,
      description: '',
      price: item.edition.price,
      originalPrice: item.edition.originalPrice,
      includedContent: item.edition.includedContent,
      discountPercentage: item.edition.discountPercentage,
    },
    quantity: item.quantity,
    isAvailable: item.isAvailable,
    availabilityReason: item.availabilityReason,
  }));

  return {
    lines,
    itemCount: lines.reduce((count, line) => count + line.quantity, 0),
    hasUnavailableItems: lines.some((line) => !line.isAvailable),
    subtotal: cart?.subtotal ?? 0,
    tax: cart?.tax ?? 0,
    discount: cart?.discount ?? 0,
    total: cart?.total ?? 0,
    xp: Math.floor(((cart?.subtotal ?? 0) / 100) * 10),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
}
