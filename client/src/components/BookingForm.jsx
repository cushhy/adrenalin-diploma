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
    <form className="form booking-form" onSubmit={handleSubmit}>
      <h2>Забронировать</h2>
      <div className="booking-form__dates">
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
      </div>

      {days > 0 && (
        <p className="booking-form__total">
          {days} сут. × {formatPrice(car.pricePerDay)} = <strong>{formatPrice(total)}</strong>
        </p>
      )}

      {error && <p className="error">{error}</p>}

      <Button type="submit" loading={loading}>Забронировать</Button>
    </form>
  );
}
