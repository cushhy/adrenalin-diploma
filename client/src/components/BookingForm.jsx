import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createBooking } from '../store/bookingsSlice';
import { countDays, formatPrice, todayForInput } from '../utils/format';
import Input from './Input';
import Button from './Button';

export default function BookingForm({ car }) {
  const [dates, setDates] = useState({ startDate: '', endDate: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const today = todayForInput();
  const days = countDays(dates.startDate, dates.endDate);
  const total = days * car.pricePerDay;

  const handleChange = (e) => setDates({ ...dates, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (days === 0) {
      setError('Дата возврата должна быть позже даты начала');
      return;
    }

    setLoading(true);
    try {
      // unwrap() — получить результат или выбросить ошибку сервера в catch
      await dispatch(createBooking({ carId: car._id, ...dates })).unwrap();
      navigate('/profile');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card booking-form" onSubmit={handleSubmit}>
      <h2 className="booking-form__title">Забронировать {car.title}</h2>

      <div className="booking-form__row">
        <Input
          label="Начало аренды"
          type="date"
          name="startDate"
          min={today}
          value={dates.startDate}
          onChange={handleChange}
          required
        />
        <Input
          label="Возврат"
          type="date"
          name="endDate"
          min={dates.startDate || today}
          value={dates.endDate}
          onChange={handleChange}
          required
        />

        <div className="booking-form__total">
          <span className="field__label">Итого</span>
          <strong>{days > 0 ? formatPrice(total) : '—'}</strong>
          {days > 0 && <small>{days} сут. × {formatPrice(car.pricePerDay)}</small>}
        </div>

        <Button type="submit" variant="accent" loading={loading}>
          Забронировать
        </Button>
      </div>

      {error && <p className="error">{error}</p>}
    </form>
  );
}
