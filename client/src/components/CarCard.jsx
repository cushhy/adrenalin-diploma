import { Link } from 'react-router-dom';
import CarImage from './CarImage';

// Карточка машины в каталоге (по мотивам блока «Авто в аренду» на adrenalinrnd.ru)
export default function CarCard({ car }) {
  const features = [
    car.transmission,
    car.trim && `Комплектация: ${car.trim}`,
    car.fuel && `Топливо: ${car.fuel}`,
  ].filter(Boolean);

  return (
    <Link to={`/cars/${car._id}`} className="car-card">
      <div className="car-card__preview">
        <CarImage car={car} />
        {car.year && <span className="car-card__year">{car.year}</span>}
      </div>

      <div className="car-card__info">
        <h3 className="car-card__title">{car.title}</h3>

        {features.length > 0 && (
          <ul className="car-card__features">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <p className="car-card__price">
          от <span>{car.pricePerDay.toLocaleString('ru-RU')}</span> ₽/сутки
        </p>

        <span className="btn btn--dark car-card__button">Выбрать</span>
      </div>
    </Link>
  );
}
