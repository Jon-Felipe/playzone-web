import { api } from '../../app/api/api';
import type {
  GetProfileResponse,
  UpdateProfileRequest,
  UserProfile,
} from './userTypes';

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => '/users/me/profile',
      transformResponse: (response: GetProfileResponse) => response.profile,
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation<GetProfileResponse, UpdateProfileRequest>({
      query: (profile) => ({
        url: '/users/me/profile',
        method: 'PATCH',
        body: profile,
      }),
      invalidatesTags: ['Profile'],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = userApi;
