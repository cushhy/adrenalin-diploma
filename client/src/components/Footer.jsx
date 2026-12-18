import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <p className="footer__brand">Автопарк «Адреналин»</p>
          <p className="footer__muted">Аренда автомобилей в Ростове-на-Дону</p>
        </div>

        <nav className="footer__nav">
          <Link to="/">Автопарк</Link>
          <Link to="/profile">Мои брони</Link>
          <Link to="/login">Вход</Link>
        </nav>

        <p className="footer__muted footer__note">
          Учебный дипломный проект
          <br />
          Result University, {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
