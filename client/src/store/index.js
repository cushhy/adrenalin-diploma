import { configureStore } from '@reduxjs/toolkit';
import carsReducer from './carsSlice';
import authReducer from './authSlice';
import bookingsReducer from './bookingsSlice';

export const store = configureStore({
  reducer: {
    cars: carsReducer,
    auth: authReducer,
    bookings: bookingsReducer,
  },
});
