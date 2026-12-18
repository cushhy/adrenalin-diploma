import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMyBookings } from '../store/bookingsSlice';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import BookingItem from '../components/BookingItem';

export default function ProfilePage() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchMyBookings());
  }, [dispatch]);

  return (
    <section>
      <h1>Мои брони</h1>
      <p className="muted profile__hello">Здравствуйте, {user.name}!</p>

      {status === 'loading' && <Loader />}
      {status === 'failed' && <p className="error">{error}</p>}

      {status === 'succeeded' &&
        (items.length === 0 ? (
          <p>
            Броней пока нет. <Link to="/" className="link">Выбрать машину</Link>
          </p>
        ) : (
          <ul className="booking-list">
            {items.map((booking) => (
              <BookingItem key={booking._id} booking={booking} />
            ))}
          </ul>
        ))}
    </section>
  );
}
