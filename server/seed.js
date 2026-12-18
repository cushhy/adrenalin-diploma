import 'dotenv/config';
import mongoose from 'mongoose';
import Car from './models/Car.js';

const cars = [
    { title: 'Lada Vesta', pricePerDay: 2500, year: 2022, description: 'Седан, механика, кондиционер' },
    { title: 'Lada Granta', pricePerDay: 1900, year: 2021, description: 'Экономичный седан для города' },
    { title: 'Hyundai Solaris', pricePerDay: 3000, year: 2020, description: 'Автомат, комфорт для поездок' },
    { title: 'Kia Rio', pricePerDay: 3200, year: 2021, description: 'Автомат, мультимедиа, камера' },
    { title: 'Renault Logan', pricePerDay: 2200, year: 2019, description: 'Вместительный и надёжный' },
];

await mongoose.connect(process.env.MONGO_URL);
await Car.deleteMany();        // очищаем, чтобы не было дублей
await Car.insertMany(cars);
console.log(`Добавлено машин: ${cars.length}`);
await mongoose.disconnect();