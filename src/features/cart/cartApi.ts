import { api } from '../../app/api/api';
import type {
  AddCartItemRequest,
  ApiCart,
  MergeCartRequest,
} from './cartTypes';

export const cartApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCart: builder.query<ApiCart, void>({
      query: () => '/cart',
      providesTags: ['Cart'],
    }),
    addCartItem: builder.mutation<ApiCart, AddCartItemRequest>({
      query: (body) => ({
        url: '/cart/items',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Cart'],
    }),
    mergeCart: builder.mutation<ApiCart, MergeCartRequest>({
      query: (body) => ({
        url: '/cart/merge',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Cart'],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddCartItemMutation,
  useMergeCartMutation,
} = cartApi;
