import { api } from '../../app/api/api';
import type { UserProfile } from './userTypes';

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => '/users/me/profile',
      providesTags: ['Profile'],
    }),
  }),
});

export const { useGetProfileQuery } = userApi;
