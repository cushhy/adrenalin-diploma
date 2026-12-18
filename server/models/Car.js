import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    year: Number,
    // Класс авто — по нему фильтруется каталог (как вкладки на adrenalinrnd.ru)
    carClass: {
      type: String,
      enum: ['comfort', 'comfort-plus', 'business'],
      default: 'comfort',
    },
    transmission: String, // Автомат / Механика / Робот / Вариатор
    fuel: String, // бензин, пропан, метан…
    trim: String, // комплектация
    imageUrl: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model('Car', carSchema);
