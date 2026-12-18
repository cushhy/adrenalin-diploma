import { formatPrice } from '../utils/format';

// Первый экран каталога: видео на фоне, заголовок и цифры по автопарку
export default function Hero({ carsCount, minPrice }) {
  return (
    <section className="hero">
      <video
        className="hero__video"
        src="/video/intro.mp4"
        poster="/video/intro-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="container hero__inner">
        <h1 className="hero__title">Аренда автомобилей в Ростове-на-Дону</h1>
        <p className="hero__subtitle">
          Выберите машину, укажите даты — бронь оформляется онлайн за пару минут
        </p>

        <a href="#catalog" className="btn btn--accent hero__button">
          Выбрать автомобиль
        </a>

        <ul className="hero__stats">
          <li>
            <strong>{carsCount}</strong>
            <span>автомобилей в парке</span>
          </li>
          <li>
            <strong>3</strong>
            <span>класса: от эконома до бизнеса</span>
          </li>
          <li>
            <strong>{minPrice ? formatPrice(minPrice) : '—'}</strong>
            <span>минимальная цена за сутки</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
