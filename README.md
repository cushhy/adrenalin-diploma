# Адреналин — прокат автомобилей

Дипломный проект курса «Frontend-разработчик» (Result University). Оформление сделано по мотивам сайта автопарка adrenalinrnd.ru, который я разрабатываю.

SPA-приложение с клиент-серверной архитектурой: пользователь выбирает машину в каталоге, бронирует её на даты и управляет своими бронями; администратор управляет автопарком и видит все брони.

## Стек

**Frontend:** React, React Router, Redux Toolkit, Vite
**Backend:** Node.js, Express, MongoDB + Mongoose, JWT, bcrypt
**Деплой:** Docker Compose (MongoDB + API + nginx), Caddy с HTTPS на VPS

## Возможности

- Каталог автомобилей с фильтром по классам (Бизнес / Комфорт+ / Комфорт) и страница каждой машины
- Регистрация и вход (JWT-токен)
- Бронирование машины на даты с расчётом стоимости и проверкой занятости
- Личный кабинет «Мои брони» с отменой брони
- Админка: добавление, редактирование и удаление машин, просмотр и отмена всех броней
- Приватные страницы: «Мои брони» — для вошедших, «Админка» — только для администратора

## Соответствие требованиям

| Требование | Где реализовано |
|---|---|
| Вывод списка элементов | Каталог (`CatalogPage`), «Мои брони», админка |
| Форма отправки | Бронирование, вход, регистрация, форма машины |
| Страница одного элемента | `/cars/:id` (`CarPage`) |
| Приватные страницы | `PrivateRoute`: `/profile`, `/admin/*` |
| Библиотека управления состоянием | Redux Toolkit: `carsSlice`, `authSlice`, `bookingsSlice` |
| Редактирование элементов | Админка → «Изменить» (`CarFormPage`) |
| Удаление элементов | Удаление машины, отмена брони |
| Кастомные хуки | `useFetch`, `useAuth` |
| Loader | `Loader` во время загрузки данных |
| Базовые компоненты | `Input`, `Button` |
| Express.js | `server/index.js` |
| CRUD-операции | `GET / POST / PATCH / DELETE` для машин, `GET / POST / DELETE` для броней |
| Middleware | `checkAuth`, `checkAdmin`, обработчик ошибок, `express.json`, `cors` |
| Модели Mongoose | `Car`, `User`, `Booking` |
| Вход и регистрация | `POST /api/auth/register`, `POST /api/auth/login` |

## Запуск

Нужны **Node.js 18+** и **MongoDB** (локально на `127.0.0.1:27017`).

### 1. Сервер

```bash
cd server
npm install
cp .env.example .env      # при необходимости поменяйте JWT_SECRET
npm run seed              # тестовые машины и пользователи
npm run dev               # http://localhost:3001
```

### 2. Клиент (в другом окне терминала)

```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

### Тестовые аккаунты

| Роль | Email | Пароль |
|---|---|---|
| Администратор | `admin@adrenalin.ru` | `admin123` |
| Пользователь | `user@adrenalin.ru` | `user123` |

## Деплой на сервер (Docker)

Всё приложение поднимается одной командой: MongoDB, API на Express и фронтенд, собранный и отданный через nginx (он же проксирует `/api` на сервер).

```bash
git clone https://github.com/cushhy/adrenalin-diploma.git
cd adrenalin-diploma
cp .env.example .env          # заполните JWT_SECRET и CLIENT_URL
docker compose up -d --build
docker compose exec server node seed.js   # тестовые данные
```

Сайт откроется на `127.0.0.1:8080`, наружу его по HTTPS отдаёт Caddy:

```
diploma.example.ru {
    reverse_proxy 127.0.0.1:8080
}
```

## REST API

| Метод | Адрес | Доступ | Что делает |
|---|---|---|---|
| POST | `/api/auth/register` | все | Регистрация |
| POST | `/api/auth/login` | все | Вход, возвращает токен |
| GET | `/api/auth/me` | вошедший | Текущий пользователь |
| GET | `/api/cars` | все | Список машин |
| GET | `/api/cars/:id` | все | Одна машина |
| POST | `/api/cars` | админ | Добавить машину |
| PATCH | `/api/cars/:id` | админ | Изменить машину |
| DELETE | `/api/cars/:id` | админ | Удалить машину (и её брони) |
| POST | `/api/bookings` | вошедший | Забронировать |
| GET | `/api/bookings/my` | вошедший | Мои брони |
| GET | `/api/bookings` | админ | Все брони |
| DELETE | `/api/bookings/:id` | владелец или админ | Отменить бронь |

Токен передаётся в заголовке `Authorization: Bearer <token>`.

## Структура

```
server/
  index.js            — Express-сервер, подключение роутов и MongoDB
  models/             — модели Mongoose: Car, User, Booking
  routes/             — роуты: auth, cars, bookings
  middleware/auth.js  — проверка токена и роли
  seed.js             — тестовые данные
client/src/
  api.js              — функция запросов к серверу
  store/              — Redux: машины, авторизация, брони
  hooks/              — useFetch, useAuth
  components/         — Header, Loader, Input, Button, CarCard, BookingForm, PrivateRoute…
  pages/              — страницы приложения
```
