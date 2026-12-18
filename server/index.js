import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import carsRouter from './routes/cars.js';
import authRouter from './routes/auth.js';
import bookingsRouter from './routes/bookings.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/cars', carsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/auth', authRouter);

// middleware ошибок: если что-то упало, отвечаем аккуратно, а не роняем сервер
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
});

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        app.listen(process.env.PORT, () =>
            console.log(`Сервер запущен: http://localhost:${process.env.PORT}`)
        );
    })
    .catch((err) => console.error('Не удалось подключиться к MongoDB:', err));