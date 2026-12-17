import { api } from '../../app/api/api';
import type {
  CreatePublisherRequest,
  CreatePublisherResponse,
  Publisher,
  PublishersQuery,
  PublishersResponse,
} from './publisherTypes';

export const publisherApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMyPublisher: builder.query<Publisher, void>({
      query: () => '/publishers/me',
    }),
    getPublishers: builder.query<PublishersResponse, PublishersQuery | void>({
      query: (params) => ({
        url: '/publishers',
        params: params ?? {},
      }),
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

export const {
  useGetMyPublisherQuery,
  useGetPublishersQuery,
  useCreatePublisherMutation,
} = publisherApi;
