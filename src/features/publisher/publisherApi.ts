import { api } from '../../app/api/api';
import type {
  CreatePublisherRequest,
  CreatePublisherResponse,
  Publisher,
} from './publisherTypes';

export const publisherApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMyPublisher: builder.query<Publisher, void>({
      query: () => '/publishers/me',
    }),
    createPublisher: builder.mutation<
      CreatePublisherResponse,
      CreatePublisherRequest
    >({
      query: (publisher) => ({
        url: '/publishers',
        method: 'POST',
        body: publisher,
      }),
    }),
  }),
});

export const { useGetMyPublisherQuery, useCreatePublisherMutation } =
  publisherApi;
