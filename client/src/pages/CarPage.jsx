import { Link, useLocation, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import CarImage from '../components/CarImage';
import BookingForm from '../components/BookingForm';
import { formatPrice } from '../utils/format';
import { classLabel } from '../utils/carOptions';

export default function CarPage() {
  const { id } = useParams(); // берём id из адреса /cars/:id
  const location = useLocation();
  const { data: car, loading, error } = useFetch(`/cars/${id}`);
  const { isAuth } = useAuth();

  if (loading) return <Loader />;
  if (error) return <p className="page container error">{error}</p>;

  const specs = [
    ['Класс', classLabel(car.carClass)],
    ['Год выпуска', car.year],
    ['Коробка передач', car.transmission],
    ['Комплектация', car.trim],
    ['Топливо', car.fuel],
  ].filter(([, value]) => value);

  return (
    <section className="page container car-page">
      <Link to="/" className="back-link">← Назад в автопарк</Link>

      <div className="car-page__grid">
        <div className="car-page__preview">
          <CarImage car={car} />
        </div>

        <div className="car-page__info">
          <span className="badge">{classLabel(car.carClass)}</span>
          <h1 className="car-page__title">{car.title}</h1>

          <dl className="specs">
            {specs.map(([name, value]) => (
              <div className="specs__row" key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          {car.description && <p className="car-page__description">{car.description}</p>}

          <p className="car-page__price">
            {formatPrice(car.pricePerDay)} <span>/ сутки</span>
          </p>
        </div>
      </div>

      {isAuth ? (
        <BookingForm car={car} />
      ) : (
        <div className="card car-page__login">
          <p>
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
        </div>
      )}
    </section>
  );
}
