// Адрес API. По умолчанию — тот же сайт, путь /api:
// в разработке его перенаправляет Vite (vite.config.js), на сервере — nginx.
const API_URL = import.meta.env.VITE_API_URL || '/api';

// Одна функция для всех запросов к серверу.
// Сама подставляет токен и превращает ошибку сервера в обычную JS-ошибку.
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(API_URL + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null; // пустой ответ (например, после удаления)

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Ошибка запроса');
  return data;
}
