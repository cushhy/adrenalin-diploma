import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCars } from '../store/carsSlice';
import Hero from '../components/Hero';
import ClassTabs from '../components/ClassTabs';
import CarCard from '../components/CarCard';
import Loader from '../components/Loader';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.cars);
  const [carClass, setCarClass] = useState('all');

  useEffect(() => {
    dispatch(fetchCars());
  }, [dispatch]);

  // Фильтр по вкладке класса
  const cars = carClass === 'all' ? items : items.filter((car) => car.carClass === carClass);
  const minPrice = items.length ? Math.min(...items.map((car) => car.pricePerDay)) : null;

  return (
    <>
      <Hero carsCount={items.length} minPrice={minPrice} />

      <section className="page container" id="catalog">
        <h2 className="section-title">Авто в аренду</h2>
        <ClassTabs value={carClass} onChange={setCarClass} />

        {status === 'loading' && <Loader />}
        {status === 'failed' && <p className="error">{error}</p>}

        {status === 'succeeded' &&
          (cars.length === 0 ? (
            <p className="muted center">В этом классе машин пока нет.</p>
          ) : (
            <div className="catalog">
              {cars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          ))}
      </section>
    </>
  );
}
