import { configureStore } from '@reduxjs/toolkit';
import bookingsReducer from './bookingsSlice';
import authReducer from './authSlice';
import listingsReducer from './listingsSlice';
import { api } from './api';

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    auth: authReducer,
    listings: listingsReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
