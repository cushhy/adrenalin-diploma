import { createSlice, createAsyncThunk, isAnyOf } from '@reduxjs/toolkit';
import { api } from '../api';

export const login = createAsyncThunk('auth/login', async (credentials) => {
    const data = await api('/auth/login', { method: 'POST', body: credentials });
    localStorage.setItem('token', data.token);
    return data.user;
});

export const register = createAsyncThunk('auth/register', async (form) => {
    const data = await api('/auth/register', { method: 'POST', body: form });
    localStorage.setItem('token', data.token);
    return data.user;
});

// При открытии сайта: если токен сохранён — узнаём, кто мы
export const fetchMe = createAsyncThunk('auth/me', async () => {
    try {
        return await api('/auth/me');
    } catch (err) {
        localStorage.removeItem('token'); // токен протух — выкидываем
        throw err;
    }
});

// Выход: чистим токен и сбрасываем пользователя
export const logoutUser = () => (dispatch) => {
    localStorage.removeItem('token');
    dispatch(logout());
};

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        status: localStorage.getItem('token') ? 'checking' : 'idle',
        error: null,
    },
    reducers: {
        logout(state) {
            state.user = null;
            state.status = 'idle';
        },
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMe.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = 'idle';
            })
            .addCase(fetchMe.rejected, (state) => {
                state.user = null;
                state.status = 'idle';
            })
            .addMatcher(isAnyOf(login.pending, register.pending), (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addMatcher(isAnyOf(login.fulfilled, register.fulfilled), (state, action) => {
                state.status = 'idle';
                state.user = action.payload;
            })
            .addMatcher(isAnyOf(login.rejected, register.rejected), (state, action) => {
                state.status = 'idle';
                state.error = action.error.message;
            });
    },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;