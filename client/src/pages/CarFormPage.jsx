import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createCar, updateCar } from '../store/carsSlice';
import { useFetch } from '../hooks/useFetch';
import Loader from '../components/Loader';
import Input from '../components/Input';
import Button from '../components/Button';

const EMPTY_FORM = { title: '', pricePerDay: '', year: '', imageUrl: '', description: '' };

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
      setForm({
        title: car.title ?? '',
        pricePerDay: car.pricePerDay ?? '',
        year: car.year ?? '',
        imageUrl: car.imageUrl ?? '',
        description: car.description ?? '',
      });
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
      title: form.title.trim(),
      pricePerDay: Number(form.pricePerDay),
      year: form.year ? Number(form.year) : undefined,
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
  if (loadError) return <p className="error">{loadError}</p>;

  return (
    <section className="auth">
      <Link to="/admin" className="link">← Назад в админку</Link>
      <h1>{isEdit ? 'Редактирование машины' : 'Новая машина'}</h1>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <Input label="Название" name="title" value={form.title} onChange={handleChange} error={errors.title} />
        <Input
          label="Цена за сутки, ₽"
          type="number"
          name="pricePerDay"
          value={form.pricePerDay}
          onChange={handleChange}
          error={errors.pricePerDay}
        />
        <Input label="Год выпуска" type="number" name="year" value={form.year} onChange={handleChange} error={errors.year} />
        <Input label="Ссылка на фото" name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
        <Input label="Описание" as="textarea" rows={4} name="description" value={form.description} onChange={handleChange} />

        {submitError && <p className="error">{submitError}</p>}

        <Button type="submit" loading={saving}>
          {isEdit ? 'Сохранить' : 'Добавить'}
        </Button>
      </form>
    </section>
  );
}
