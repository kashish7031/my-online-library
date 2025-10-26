// src/store/bookSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { initialBooks } from '../data';

export const bookSlice = createSlice({
  name: 'books',
  initialState: {
    list: initialBooks,
  },
  reducers: {
    // Reducer for adding a new book
    addBook: (state, action) => {
      // Add the new book to the beginning of the list 
      state.list.unshift(action.payload);
    },
  },
});

// Export the action creator
export const { addBook } = bookSlice.actions;

// Export the reducer
export default bookSlice.reducer;