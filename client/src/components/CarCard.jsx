import { Link } from 'react-router-dom';
import CarImage from './CarImage';
import { formatPrice } from '../utils/format';

export default function CarCard({ car }) {
  return (
    <Link to={`/cars/${car._id}`} className="car-card">
      <CarImage car={car} />
      <div className="car-card__body">
        <h3 className="car-card__title">{car.title}</h3>
        {car.year && <p className="car-card__year">{car.year} г.</p>}
        <p className="car-card__price">{formatPrice(car.pricePerDay)} / сутки</p>
      </div>
    </Link>
  );
}
