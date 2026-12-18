import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCar, updateCar } from '../store/carsSlice';
import { useFetch } from '../hooks/useFetch';
import Loader from '../components/Loader';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import CarImage from '../components/CarImage';
import { CAR_CLASSES, TRANSMISSIONS } from '../utils/carOptions';

const EMPTY_FORM = {
  title: '',
  carClass: 'comfort',
  pricePerDay: '',
  year: '',
  transmission: 'Автомат',
  trim: '',
  fuel: '',
  imageUrl: '',
  description: '',
};

function validate(form) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (form.title.trim().length < 2) errors.title = 'Укажите название';
  if (!(Number(form.pricePerDay) > 0)) errors.pricePerDay = 'Цена должна быть больше 0';
  if (form.year && (Number(form.year) < 1990 || Number(form.year) > currentYear + 1)) {
    errors.year = `Год от 1990 до ${currentYear + 1}`;
  }
  return errors;
}

// Одна форма и для добавления (/admin/cars/new), и для редактирования (/admin/cars/:id/edit)
export default function CarFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const { data: car, loading, error: loadError } = useFetch(isEdit ? `/cars/${id}` : null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [saving, setSaving] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Когда машина загрузилась — заполняем форму её данными
  useEffect(() => {
    if (car) {
      const filled = {};
      for (const key of Object.keys(EMPTY_FORM)) filled[key] = car[key] ?? EMPTY_FORM[key];
      setForm(filled);
    }
  }, [car]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const payload = {
      ...form,
      title: form.title.trim(),
      pricePerDay: Number(form.pricePerDay),
      year: form.year ? Number(form.year) : undefined,
      trim: form.trim.trim(),
      fuel: form.fuel.trim(),
      imageUrl: form.imageUrl.trim(),
      description: form.description.trim(),
    };

    setSaving(true);
    try {
      if (isEdit) {
        await dispatch(updateCar({ id, ...payload })).unwrap();
      } else {
        await dispatch(createCar(payload)).unwrap();
      }
      navigate('/admin');
    } catch (err) {
      setSubmitError(err.message);
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (loadError) return <p className="page container error">{loadError}</p>;

  return (
    <section className="page container">
      <Link to="/admin" className="back-link">← Назад в админку</Link>
      <h1 className="page-title">{isEdit ? 'Редактирование машины' : 'Новая машина'}</h1>

      <div className="car-form">
        <form className="card form" onSubmit={handleSubmit} noValidate>
          <Input label="Название" name="title" value={form.title} onChange={handleChange} error={errors.title} />

          <div className="form__row">
            <Select label="Класс" name="carClass" value={form.carClass} onChange={handleChange} options={CAR_CLASSES} />
            <Input
              label="Цена за сутки, ₽"
              type="number"
              name="pricePerDay"
              value={form.pricePerDay}
              onChange={handleChange}
              error={errors.pricePerDay}
            />
          </div>

          <div className="form__row">
            <Input label="Год выпуска" type="number" name="year" value={form.year} onChange={handleChange} error={errors.year} />
            <Select
              label="Коробка передач"
              name="transmission"
              value={form.transmission}
              onChange={handleChange}
              options={TRANSMISSIONS}
            />
          </div>

          <div className="form__row">
            <Input label="Комплектация" name="trim" value={form.trim} onChange={handleChange} placeholder="Comfort" />
            <Input label="Топливо" name="fuel" value={form.fuel} onChange={handleChange} placeholder="Пропан" />
          </div>

          <Input
            label="Фото (ссылка)"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="/img/cars/kiario.webp или https://…"
          />
          <Input label="Описание" as="textarea" rows={4} name="description" value={form.description} onChange={handleChange} />

          {submitError && <p className="error">{submitError}</p>}

          <Button type="submit" variant="accent" loading={saving}>
            {isEdit ? 'Сохранить' : 'Добавить машину'}
          </Button>
        </form>

        {/* Живой предпросмотр: как машина будет выглядеть в каталоге */}
        <aside className="car-form__preview">
          <p className="field__label">Предпросмотр фото</p>
          <div className="car-form__image">
            <CarImage car={{ title: form.title || 'Новая машина', imageUrl: form.imageUrl }} />
          </div>
        </aside>
      </div>
    </section>
  );
}
