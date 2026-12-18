// Фото машины. Если ссылки нет — аккуратная заглушка с названием.
export default function CarImage({ car, className = '' }) {
  if (car.imageUrl) {
    return <img className={`car-image ${className}`} src={car.imageUrl} alt={car.title} />;
  }

  return (
    <div className={`car-image car-image--empty ${className}`}>
      <span>{car.title}</span>
    </div>
  );
}
