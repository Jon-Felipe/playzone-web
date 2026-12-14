import { api } from '../../app/api/api';
import type {
  CreatePublisherRequest,
  CreatePublisherResponse,
} from './publisherTypes';

export const publisherApi = api.injectEndpoints({
  endpoints: (builder) => ({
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

export const { useCreatePublisherMutation } = publisherApi;
