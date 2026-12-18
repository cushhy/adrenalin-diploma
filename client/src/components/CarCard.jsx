import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <Link to={`/cars/${car._id}`} className="car-card">
      <h3 className="car-card__title">{car.title}</h3>
      <p className="car-card__year">{car.year} г.</p>
      <p className="car-card__price">
        {car.pricePerDay.toLocaleString("ru-RU")} ₽ / сутки
      </p>
    </Link>
  );
}
