import { api } from '../../app/api/api';
import type {
  ApiGame,
  CreateGameInput,
  GamesQuery,
  GamesResponse,
  GenreOption,
  LanguageOption,
  TagOption,
} from './gamesTypes';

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
    createGame: builder.mutation<ApiGame, CreateGameInput>({
      query: (game) => ({
        url: '/games',
        method: 'POST',
        body: game,
      }),
      invalidatesTags: [{ type: 'Game', id: 'LIST' }],
    }),
    getGenres: builder.query<GenreOption[], void>({
      query: () => '/genres',
    }),
    getTags: builder.query<TagOption[], void>({
      query: () => '/tags',
    }),
    getLanguages: builder.query<LanguageOption[], void>({
      query: () => '/languages',
    }),
  }),
});

export const {
  useGetGamesQuery,
  useGetGameBySlugQuery,
  useCreateGameMutation,
  useGetGenresQuery,
  useGetTagsQuery,
  useGetLanguagesQuery,
} = gamesApi;
