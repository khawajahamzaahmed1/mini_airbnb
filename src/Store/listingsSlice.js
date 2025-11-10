import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  listings: [],
};

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    addListing: (state, action) => {
      state.listings.push(action.payload);
    },
  },
});

export const { addListing } = listingsSlice.actions;

export default listingsSlice.reducer;