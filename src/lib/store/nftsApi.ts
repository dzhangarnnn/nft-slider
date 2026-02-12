import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { NftCard } from '@/types';

export const nftsApi = createApi({
  reducerPath: 'nftsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.coingecko.com/api/v3/',
  }),
  endpoints: (builder) => ({
    getNfts: builder.query<NftCard[], void>({
      query: () => 'nfts/list',
    }),
  }),
});

export const { useGetNftsQuery } = nftsApi;
