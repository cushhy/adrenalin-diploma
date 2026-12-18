import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { cancelBooking } from '../store/bookingsSlice';
import { formatDate, formatPrice } from '../utils/format';
import CarImage from './CarImage';
import Button from './Button';

// Одна бронь в списке. showUser — показывать, кто забронировал (для админки).
export default function BookingItem({ booking, showUser = false }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const car = booking.car;

  const handleCancel = async () => {
    if (!window.confirm('Отменить бронь?')) return;
    setLoading(true);
    try {
      await dispatch(cancelBooking(booking._id)).unwrap();
    } catch (err) {
      alert(err.message);
      setLoading(false);
    }
  };

  return (
    <li className="booking-item">
      <div className="booking-item__preview">
        {car ? <CarImage car={car} /> : <div className="car-image car-image--empty" />}
      </div>

      <div className="booking-item__info">
        <h3>{car ? <Link to={`/cars/${car._id}`}>{car.title}</Link> : 'Машина удалена'}</h3>
        <p className="booking-item__dates">
          {formatDate(booking.startDate)} — {formatDate(booking.endDate)}
        </p>
        {showUser && booking.user && (
          <p className="booking-item__user">
            {booking.user.name} · {booking.user.email}
          </p>
        )}
      </div>

      <div className="booking-item__side">
        <span className="booking-item__price">{formatPrice(booking.totalPrice)}</span>
        <Button variant="danger" loading={loading} onClick={handleCancel}>
          Отменить
        </Button>
      </div>
    </li>
  );
}
