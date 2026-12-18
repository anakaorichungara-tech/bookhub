import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-interno">
        <NavLink to="/" className="logo">📚 BookHub</NavLink>
        <nav className="navbar-links">
          <NavLink to="/" end>Catálogo</NavLink>
          <NavLink to="/libros/nuevo">Nuevo libro</NavLink>
        </nav>
      </div>
    </header>
  );
}
