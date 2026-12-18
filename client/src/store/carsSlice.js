import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Асинхронное действие: сходить на сервер за списком машин
export const fetchCars = createAsyncThunk('cars/fetchAll', () => api('/cars'));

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
            });
    },
});

export default carsSlice.reducer;