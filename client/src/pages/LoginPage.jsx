import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { login, clearError } from "../store/authSlice";
import { useAuth } from "../hooks/useAuth";
import Input from "../components/Input";
import Button from "../components/Button";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, error } = useAuth();

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login(form));
    if (login.fulfilled.match(result)) {
      navigate(location.state?.from || "/"); // возвращаем туда, куда хотел попасть
    }
  };

  return (
    <section className="auth">
      <h1>Вход</h1>
      <form className="form" onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          label="Пароль"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && <p className="error">{error}</p>}
        <Button type="submit" loading={isLoading}>
          Войти
        </Button>
      </form>
      <p>
        Нет аккаунта?{" "}
        <Link to="/register" className="link">
          Зарегистрироваться
        </Link>
      </p>
    </section>
  );
}
