import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCars } from '../store/carsSlice';
import CarCard from '../components/CarCard';
import Loader from '../components/Loader';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.cars);

  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  if (status === 'loading') return <Loader />;
  if (status === 'failed') return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Наш автопарк</h1>
      {items.length === 0 ? (
        <p className="muted">Машин пока нет.</p>
      ) : (
        <div className="catalog">
          {items.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}
    </section>
  );
}
