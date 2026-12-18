import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register, clearError } from "../store/authSlice";
import { useAuth } from "../hooks/useAuth";
import Input from "../components/Input";
import Button from "../components/Button";

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Минимум 2 символа";
  if (!form.email.includes("@")) errors.email = "Некорректный email";
  if (form.password.length < 6) errors.password = "Минимум 6 символов";
  if (form.password !== form.confirm) errors.confirm = "Пароли не совпадают";
  return errors;
}

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useAuth();

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // есть ошибки — не отправляем

    const { name, email, password } = form;
    const result = await dispatch(register({ name, email, password }));
    if (register.fulfilled.match(result)) navigate("/");
  };

  return (
    <section className="auth">
      <h1>Регистрация</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Имя"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Пароль"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          label="Повторите пароль"
          type="password"
          name="confirm"
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
        {error && <p className="error">{error}</p>}
        <Button type="submit" loading={isLoading}>
          Зарегистрироваться
        </Button>
      </form>
      <p>
        Уже есть аккаунт?{" "}
        <Link to="/login" className="link">
          Войти
        </Link>
      </p>
    </section>
  );
}
