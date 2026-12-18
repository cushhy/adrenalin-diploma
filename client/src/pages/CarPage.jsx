import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import Loader from "../components/Loader";

export default function CarPage() {
  const { id } = useParams(); // берём id из адреса /cars/:id
  const { data: car, loading, error } = useFetch(`/cars/${id}`);

  if (loading) return <Loader />;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="car-page">
      <Link to="/">← Назад в каталог</Link>
      <h1>{car.title}</h1>
      <p>Год выпуска: {car.year}</p>
      <p>{car.description}</p>
      <p className="car-page__price">
        {car.pricePerDay.toLocaleString("ru-RU")} ₽ / сутки
      </p>
      {/* сюда завтра добавим форму бронирования */}
    </section>
  );
}
