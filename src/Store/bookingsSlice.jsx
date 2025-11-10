import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: [],
};

export const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
    removeBooking: (state, action) => {
      state.bookings = state.bookings.filter(
        (booking) => booking.id !== action.payload
      );
    },
  },
});

export const { addBooking, removeBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
