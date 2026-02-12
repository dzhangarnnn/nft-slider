import { configureStore } from '@reduxjs/toolkit';
import { nftsApi } from './nftsApi';

export const store = configureStore({
  reducer: {
    [nftsApi.reducerPath]: nftsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(nftsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
