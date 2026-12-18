// Заполняет базу тестовыми данными: машины + два пользователя (админ и обычный).
// Запуск: npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Car from './models/Car.js';
import User from './models/User.js';
import Booking from './models/Booking.js';

const cars = [
  { title: 'Lada Vesta', pricePerDay: 2500, year: 2022, description: 'Седан, механика, кондиционер' },
  { title: 'Lada Granta', pricePerDay: 1900, year: 2021, description: 'Экономичный седан для города' },
  { title: 'Hyundai Solaris', pricePerDay: 3000, year: 2020, description: 'Автомат, комфорт для поездок' },
  { title: 'Kia Rio', pricePerDay: 3200, year: 2021, description: 'Автомат, мультимедиа, камера' },
  { title: 'Renault Logan', pricePerDay: 2200, year: 2019, description: 'Вместительный и надёжный' },
];

// Тестовые аккаунты — их же указываем в README для проверяющего
const users = [
  { name: 'Администратор', email: 'admin@adrenalin.ru', password: 'admin123', role: 'admin' },
  { name: 'Иван', email: 'user@adrenalin.ru', password: 'user123', role: 'user' },
];

await mongoose.connect(process.env.MONGO_URL);

// Машины и брони пересоздаём с нуля (брони ссылаются на машины)
await Booking.deleteMany();
await Car.deleteMany();
await Car.insertMany(cars);
console.log(`Машин добавлено: ${cars.length}`);

// Пользователей не удаляем — только создаём/обновляем тестовых
for (const { password, ...user } of users) {
  const passwordHash = await bcrypt.hash(password, 10);
  await User.findOneAndUpdate(
    { email: user.email },
    { ...user, passwordHash },
    { upsert: true }
  );
  console.log(`Пользователь: ${user.email} / ${password} (${user.role})`);
}

await mongoose.disconnect();
