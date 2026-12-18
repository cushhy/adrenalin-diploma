import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { fetchMe } from './store/authSlice';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import CatalogPage from './pages/CatalogPage';
import CarPage from './pages/CarPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import CarFormPage from './pages/CarFormPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const dispatch = useDispatch();

  // Если токен сохранён с прошлого раза — узнаём, кто вошёл
  useEffect(() => {
    if (localStorage.getItem('token')) dispatch(fetchMe());
  }, [dispatch]);

  return (
    <div className="layout">
      <Header />
      <main className="main">
        <Routes>
          {/* Публичные страницы */}
          <Route path="/" element={<CatalogPage />} />
          <Route path="/cars/:id" element={<CarPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Только для вошедших */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            }
          />

          {/* Только для админа */}
          <Route
            path="/admin"
            element={
              <PrivateRoute adminOnly>
                <AdminPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/cars/new"
            element={
              <PrivateRoute adminOnly>
                <CarFormPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/cars/:id/edit"
            element={
              <PrivateRoute adminOnly>
                <CarFormPage />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
