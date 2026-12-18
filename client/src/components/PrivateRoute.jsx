import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from './Loader';

// Охрана приватных страниц.
// Не вошёл — отправляем на вход. adminOnly и не админ — на главную.
export default function PrivateRoute({ children, adminOnly = false }) {
  const { isAuth, isAdmin, isChecking } = useAuth();
  const location = useLocation();

  if (isChecking) return <Loader />; // ещё узнаём, вошёл ли пользователь
  if (!isAuth) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;

  return children;
}
