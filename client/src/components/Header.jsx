import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../hooks/useAuth';
import { logoutUser } from '../store/authSlice';

export default function Header() {
  const { user, isAuth, isAdmin } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header__row">
        <Link to="/" className="header__logo">
          <img src="/img/logo.webp" alt="Парк Адреналин" />
        </Link>

        <nav className="header__nav">
          <NavLink to="/" end>Автопарк</NavLink>
          {isAuth ? (
            <>
              <NavLink to="/profile">Мои брони</NavLink>
              {isAdmin && <NavLink to="/admin">Админка</NavLink>}
              <span className="header__user">{user.name}</span>
              <button className="header__logout" onClick={handleLogout}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Вход</NavLink>
              <Link to="/register" className="btn btn--accent header__cta">
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
