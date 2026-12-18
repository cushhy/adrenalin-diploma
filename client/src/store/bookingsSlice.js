import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';
import { logout } from './authSlice';

// Брони текущего пользователя
export const fetchMyBookings = createAsyncThunk('bookings/fetchMy', () => api('/bookings/my'));

// Все брони (админ)
export const fetchAllBookings = createAsyncThunk('bookings/fetchAll', () => api('/bookings'));

// Создать бронь
export const createBooking = createAsyncThunk('bookings/create', (data) =>
  api('/bookings', { method: 'POST', body: data })
);

// Отменить (удалить) бронь
export const cancelBooking = createAsyncThunk('bookings/cancel', async (id) => {
  await api(`/bookings/${id}`, { method: 'DELETE' });
  return id;
});

const startLoading = (state) => {
  state.status = 'loading';
  state.error = null;
};

const saveList = (state, action) => {
  state.status = 'succeeded';
  state.items = action.payload;
};

const saveError = (state, action) => {
  state.status = 'failed';
  state.error = action.error.message;
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyBookings.pending, startLoading)
      .addCase(fetchMyBookings.fulfilled, saveList)
      .addCase(fetchMyBookings.rejected, saveError)
      .addCase(fetchAllBookings.pending, startLoading)
      .addCase(fetchAllBookings.fulfilled, saveList)
      .addCase(fetchAllBookings.rejected, saveError)
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.items = state.items.filter((booking) => booking._id !== action.payload);
      })
      // После выхода чужие брони в памяти оставлять нельзя
      .addCase(logout, (state) => {
        state.items = [];
        state.status = 'idle';
      });
  },
});

export default bookingsSlice.reducer;
