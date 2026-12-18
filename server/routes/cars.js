import { Router } from 'express';
import Car from '../models/Car.js';
import { checkAuth, checkAdmin } from '../middleware/auth.js';
import Booking from '../models/Booking.js';

const router = Router();

router.get('/', async (req, res) => {
    const cars = await Car.find();
    res.json(cars);
});

router.get('/:id', async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ error: 'Машина не найдена' });
    res.json(car);
});

router.post('/', checkAuth, checkAdmin, async (req, res) => {
    const car = await Car.create(req.body);
    res.status(201).json(car);
});

router.patch('/:id', checkAuth, checkAdmin, async (req, res) => {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(car);
});

router.delete('/:id', checkAuth, checkAdmin, async (req, res) => {
    await Booking.deleteMany({ car: req.params.id });
    await Car.findByIdAndDelete(req.params.id);
    res.status(204).end();
});

export default router;