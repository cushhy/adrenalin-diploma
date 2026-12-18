import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        АДРЕНАЛИН
      </Link>
      <nav className="header__nav">
        <NavLink to="/">Каталог</NavLink>
      </nav>
    </header>
  );
}
