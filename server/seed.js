// Заполняет базу тестовыми данными: машины + два пользователя (админ и обычный).
// Запуск: npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Car from './models/Car.js';
import User from './models/User.js';
import Booking from './models/Booking.js';

// Фото лежат в client/public/img/cars
const img = (name) => `/img/cars/${name}.webp`;

const cars = [
  // ─── Бизнес ───
  {
    title: 'Chery Arrizo 8', year: 2023, carClass: 'business', pricePerDay: 3000,
    transmission: 'Робот', trim: 'Максимальная', fuel: 'Бензин', imageUrl: img('cherryarrizo8'),
    description: 'Просторный бизнес-седан с богатым оснащением: подходит для деловых поездок и трансферов.',
  },
  {
    title: 'Mercedes-Benz E-класс', year: 2019, carClass: 'business', pricePerDay: 5000,
    transmission: 'Автомат', trim: 'Avantgarde', fuel: 'Дизель', imageUrl: img('mercedecE'),
    description: 'Классика представительского класса: тишина, комфорт и статус.',
  },
  {
    title: 'BMW 5 серии', year: 2019, carClass: 'business', pricePerDay: 5000,
    transmission: 'Автомат', trim: 'Sportline', fuel: 'Дизель', imageUrl: img('bmw5'),
    description: 'Драйверский бизнес-седан с динамичным характером.',
  },
  {
    title: 'Kia K5', year: 2022, carClass: 'business', pricePerDay: 3000,
    transmission: 'Автомат', trim: 'Престиж', fuel: 'Пропан / метан', imageUrl: img('kiaK5'),
    description: 'Современный седан D-класса с экономичным газовым оборудованием.',
  },
  {
    title: 'Hyundai Sonata', year: 2021, carClass: 'business', pricePerDay: 3000,
    transmission: 'Автомат', trim: 'Classic', fuel: 'Пропан / метан', imageUrl: img('sonata'),
    description: 'Комфортный и вместительный седан для города и трассы.',
  },
  // ─── Комфорт+ ───
  {
    title: 'Haval Jolion', year: 2024, carClass: 'comfort-plus', pricePerDay: 3000,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Пропан / метан', imageUrl: img('haval'),
    description: 'Компактный кроссовер с высокой посадкой и современным салоном.',
  },
  {
    title: 'Kia Cerato', year: 2021, carClass: 'comfort-plus', pricePerDay: 2500,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Метан', imageUrl: img('kiacerato'),
    description: 'Надёжный седан C-класса с низким расходом на метане.',
  },
  // ─── Комфорт ───
  {
    title: 'Lada Vesta', year: 2026, carClass: 'comfort', pricePerDay: 2700,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Пропан', imageUrl: img('ladavesta'),
    description: 'Новая Vesta с автоматом — удобна в городе и неприхотлива в обслуживании.',
  },
  {
    title: 'Hyundai Creta', year: 2020, carClass: 'comfort', pricePerDay: 2300,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Метан', imageUrl: img('creta2020'),
    description: 'Популярный городской кроссовер с хорошим клиренсом.',
  },
  {
    title: 'Volkswagen Polo', year: 2019, carClass: 'comfort', pricePerDay: 2000,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Пропан', imageUrl: img('polo'),
    description: 'Практичный седан с большим багажником.',
  },
  {
    title: 'Kia Rio', year: 2018, carClass: 'comfort', pricePerDay: 2000,
    transmission: 'Автомат', trim: 'Comfort', fuel: 'Пропан', imageUrl: img('kiario'),
    description: 'Экономичный и простой в управлении городской седан.',
  },
  {
    title: 'Lada Granta', year: 2025, carClass: 'comfort', pricePerDay: 1800,
    transmission: 'Механика', trim: 'Classic', fuel: 'Пропан', imageUrl: img('lada-granta'),
    description: 'Самый доступный вариант в парке — для работы и повседневных поездок.',
  },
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
  await User.findOneAndUpdate({ email: user.email }, { ...user, passwordHash }, { upsert: true });
  console.log(`Пользователь: ${user.email} / ${password} (${user.role})`);
}

await mongoose.disconnect();
