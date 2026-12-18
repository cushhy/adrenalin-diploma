import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// READ: список машин
export const fetchCars = createAsyncThunk('cars/fetchAll', () => api('/cars'));

// CREATE: добавить машину (админ)
export const createCar = createAsyncThunk('cars/create', (car) =>
  api('/cars', { method: 'POST', body: car })
);

// UPDATE: изменить машину (админ)
export const updateCar = createAsyncThunk('cars/update', ({ id, ...car }) =>
  api(`/cars/${id}`, { method: 'PATCH', body: car })
);

// DELETE: удалить машину (админ)
export const deleteCar = createAsyncThunk('cars/delete', async (id) => {
  await api(`/cars/${id}`, { method: 'DELETE' });
  return id;
});

const carsSlice = createSlice({
  name: 'cars',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchCars.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createCar.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateCar.fulfilled, (state, action) => {
        const index = state.items.findIndex((car) => car._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteCar.fulfilled, (state, action) => {
        state.items = state.items.filter((car) => car._id !== action.payload);
      });
  },
});

export default carsSlice.reducer;
