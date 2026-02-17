import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { NftApiItem, NftCard } from '@/types';

export const NFT_IMAGES = [
  '/images/nft-1.svg',
  '/images/nft-2.svg',
  '/images/nft-3.svg',
  '/images/nft-4.svg',
  '/images/nft-5.svg',
]

const generateRandomBid = (): number => {
  return Number((Math.random() * 4 + 0.5).toFixed(2))
}

const generateRandomEndTime = (): number => {
  const hoursFromNow = Math.floor(Math.random() * 72) + 1
  return Date.now() + hoursFromNow * 60 * 60 * 1000
}

const generateImageIndexes = (length: number): number[] => {
  const indexes: number[] = []
  let prevIndex: number | null = null

  for (let i = 0; i < length; i++) {
    let newIndex: number

    do {
      newIndex = Math.floor(Math.random() * NFT_IMAGES.length)
    } while (newIndex === prevIndex)

    indexes.push(newIndex)
    prevIndex = newIndex
  }

  return indexes
}


export const nftsApi = createApi({
  reducerPath: 'nftsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.coingecko.com/api/v3/',
  }),
  endpoints: (builder) => ({
    getNfts: builder.query<NftCard[], void>({
      query: () => ({
        url: 'nfts/list',
        params: {
          per_page: 20
        }
      }),
      transformResponse: (response: NftApiItem[]): NftCard[] => {
        const imageIndexes = generateImageIndexes(response.length)

        return response.map((item, index) => ({
          id: item.id,
          name: item.name,
          currentBid: generateRandomBid(),
          endTime: generateRandomEndTime(),
          imageIndex: imageIndexes[index],
        }))
      },
    }),
  }),
});

export const { useGetNftsQuery } = nftsApi;
