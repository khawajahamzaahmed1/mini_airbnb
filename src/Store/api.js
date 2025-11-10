import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }),
  endpoints: (builder) => ({
    getLisitngs: builder.query({
      query: () => 'listings',
    }),
    getLisitng: builder.query({
      query: (id) => `listings/${id}`,
    }),
    createLisitng: builder.mutation({
      query: (newListing) => ({
        url: 'listings',
        method: 'POST',
        body: newListing,
      }),
    }),
    updateLisitng: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `listings/${id}`,
        method: 'PUT',
        body: rest,
      }),
    }),
    deleteLisitng: builder.mutation({
      query: (id) => ({
        url: `listings/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetLisitngsQuery,
  useGetLisitngQuery,
  useCreateLisitngMutation,
  useUpdateLisitngMutation,
  useDeleteLisitngMutation,
} = api;