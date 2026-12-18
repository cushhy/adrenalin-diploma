// Фото машины. Если ссылки нет — заглушка с названием.
export default function CarImage({ car, className = '' }) {
  if (car.imageUrl) {
    return <img className={`car-image ${className}`} src={car.imageUrl} alt={car.title} loading="lazy" />;
  }

  return (
    <div className={`car-image car-image--empty ${className}`}>
      <span>{car.title}</span>
    </div>
  );
}
