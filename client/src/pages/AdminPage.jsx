import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchCars, deleteCar } from '../store/carsSlice';
import { fetchAllBookings } from '../store/bookingsSlice';
import Loader from '../components/Loader';
import Button from '../components/Button';
import BookingItem from '../components/BookingItem';
import CarImage from '../components/CarImage';
import { formatPrice } from '../utils/format';
import { classLabel } from '../utils/carOptions';

function CarsTab() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.cars);

  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  const handleDelete = async (car) => {
    if (!window.confirm(`Удалить «${car.title}»? Брони этой машины тоже удалятся.`)) return;
    try {
      await dispatch(deleteCar(car._id)).unwrap();
    } catch (err) {
      alert(err.message);
    }
  };

  if (status === 'loading') return <Loader />;
  if (status === 'failed') return <p className="error">{error}</p>;

  return (
    <>
      <div className="admin__toolbar">
        <p className="muted">Машин в парке: {items.length}</p>
        <Link to="/admin/cars/new" className="btn btn--accent">
          + Добавить машину
        </Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th />
            <th>Машина</th>
            <th>Класс</th>
            <th>Год</th>
            <th>Цена / сутки</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((car) => (
            <tr key={car._id}>
              <td className="admin-table__photo">
                <CarImage car={car} />
              </td>
              <td className="admin-table__title">{car.title}</td>
              <td>{classLabel(car.carClass)}</td>
              <td>{car.year || '—'}</td>
              <td>{formatPrice(car.pricePerDay)}</td>
              <td>
                <div className="admin-table__actions">
                  <Link to={`/admin/cars/${car._id}/edit`} className="btn btn--ghost">
                    Изменить
                  </Link>
                  <Button variant="danger" onClick={() => handleDelete(car)}>
                    Удалить
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function BookingsTab() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchAllBookings());
  }, [dispatch]);

  if (status === 'loading') return <Loader />;
  if (status === 'failed') return <p className="error">{error}</p>;
  if (items.length === 0) return <p className="muted">Броней пока нет.</p>;

  return (
    <ul className="booking-list">
      {items.map((booking) => (
        <BookingItem key={booking._id} booking={booking} showUser />
      ))}
    </ul>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState('cars');

  return (
    <section className="page container">
      <h1 className="page-title">Админка</h1>

      <div className="class-tabs class-tabs--left">
        <button
          className={`class-tabs__item ${tab === 'cars' ? 'class-tabs__item--active' : ''}`}
          onClick={() => setTab('cars')}
        >
          Машины
        </button>
        <button
          className={`class-tabs__item ${tab === 'bookings' ? 'class-tabs__item--active' : ''}`}
          onClick={() => setTab('bookings')}
        >
          Все брони
        </button>
      </div>

      {tab === 'cars' ? <CarsTab /> : <BookingsTab />}
    </section>
  );
}
