import { Link, useLocation, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import CarImage from '../components/CarImage';
import BookingForm from '../components/BookingForm';
import { formatPrice } from '../utils/format';

export default function CarPage() {
  const { id } = useParams(); // берём id из адреса /cars/:id
  const location = useLocation();
  const { data: car, loading, error } = useFetch(`/cars/${id}`);
  const { isAuth } = useAuth();

  if (loading) return <Loader />;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="car-page">
      <Link to="/" className="link">← Назад в каталог</Link>

      <div className="car-page__grid">
        <CarImage car={car} className="car-page__image" />

        <div className="car-page__info">
          <h1>{car.title}</h1>
          {car.year && <p className="muted">Год выпуска: {car.year}</p>}
          {car.description && <p>{car.description}</p>}
          <p className="car-page__price">{formatPrice(car.pricePerDay)} / сутки</p>

          {isAuth ? (
            <BookingForm car={car} />
          ) : (
            <p className="car-page__login">
              Чтобы забронировать машину,{' '}
              <Link to="/login" state={{ from: location.pathname }} className="link">
                войдите
              </Link>{' '}
              или{' '}
              <Link to="/register" className="link">
                зарегистрируйтесь
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
