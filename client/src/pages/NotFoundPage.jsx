import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page container center not-found">
      <p className="not-found__code">404</p>
      <h1 className="page-title">Страница не найдена</h1>
      <Link to="/" className="btn btn--dark">
        В автопарк
      </Link>
    </section>
  );
}
