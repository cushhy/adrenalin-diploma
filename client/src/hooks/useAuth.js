import { useSelector } from 'react-redux';

// Всё про текущего пользователя в одном месте
export function useAuth() {
  const { user, status, error } = useSelector((state) => state.auth);

  return {
    user,
    isAuth: Boolean(user),
    isAdmin: user?.role === 'admin',
    isChecking: status === 'checking',
    isLoading: status === 'loading',
    error,
  };
}
