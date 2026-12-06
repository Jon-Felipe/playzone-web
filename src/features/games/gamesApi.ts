import { api } from '../../app/api/api';
import type { ApiGame, GamesQuery, GamesResponse } from './gamesTypes';

export const gamesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getGames: builder.query<GamesResponse, GamesQuery | void>({
      query: (params) => ({
        url: '/games',
        params: params ?? {},
      }),
      providesTags: (result) =>
        result
          ? [
              { type: 'Game' as const, id: 'LIST' },
              ...result.items.map((game) => ({
                type: 'Game' as const,
                id: game.id,
              })),
            ]
          : [{ type: 'Game' as const, id: 'LIST' }],
    }),

    getGameBySlug: builder.query<ApiGame, string>({
      query: (slug) => ({
        url: `/games/${encodeURIComponent(slug)}`,
      }),
      providesTags: (result) =>
        result ? [{ type: 'Game' as const, id: result.id }] : ['Game'],
    }),
  }),
});

export const { useGetGamesQuery, useGetGameBySlugQuery } = gamesApi;
