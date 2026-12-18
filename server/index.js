import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import carsRouter from './routes/cars.js';
import authRouter from './routes/auth.js';
import bookingsRouter from './routes/bookings.js';

const PORT = process.env.PORT || 3001;
// Откуда разрешены запросы (в разработке — Vite, на сервере задаётся в docker-compose)
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const app = express();

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json()); // middleware: превращает тело запроса в объект

app.use('/api/cars', carsRouter);
app.use('/api/auth', authRouter);
app.use('/api/bookings', bookingsRouter);

// middleware ошибок: если что-то упало, отвечаем аккуратно, а не роняем сервер
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Ошибка сервера' });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Не удалось подключиться к MongoDB:', err.message);
    process.exit(1); // в Docker контейнер перезапустится и попробует снова
  });
