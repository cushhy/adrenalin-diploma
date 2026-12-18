import { Router } from 'express';
import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import { checkAuth, checkAdmin } from '../middleware/auth.js';

const router = Router();
const DAY = 1000 * 60 * 60 * 24;

// Создать бронь (только вошедший пользователь)
router.post('/', checkAuth, async (req, res) => {
    const { carId, startDate, endDate } = req.body;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(start) || isNaN(end) || end <= start) {
        return res.status(400).json({ error: 'Проверьте даты' });
    }
    if (start < today) {
        return res.status(400).json({ error: 'Нельзя бронировать на прошедшие даты' });
    }

    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ error: 'Машина не найдена' });

    // Пересекается ли с другой бронью этой машины
    const busy = await Booking.findOne({
        car: carId,
        startDate: { $lt: end },
        endDate: { $gt: start },
    });
    if (busy) return res.status(409).json({ error: 'Машина занята на эти даты' });

    const days = Math.ceil((end - start) / DAY);
    const booking = await Booking.create({
        car: carId,
        user: req.user.id,
        startDate: start,
        endDate: end,
        totalPrice: days * car.pricePerDay,
    });

    res.status(201).json(booking);
});

// Мои брони
router.get('/my', checkAuth, async (req, res) => {
    const bookings = await Booking.find({ user: req.user.id })
        .populate('car')
        .sort({ startDate: 1 });
    res.json(bookings);
});

// Все брони (только админ)
router.get('/', checkAuth, checkAdmin, async (req, res) => {
    const bookings = await Booking.find()
        .populate('car')
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
    res.json(bookings);
});

// Отменить бронь (владелец или админ)
router.delete('/:id', checkAuth, async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Бронь не найдена' });

    const isOwner = booking.user.toString() === req.user.id;
    if (!isOwner && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Нет доступа' });
    }

    await booking.deleteOne();
    res.status(204).end();
});

export default router;