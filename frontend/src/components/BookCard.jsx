import EstadoBadge from './EstadoBadge.jsx';
import BookActions from './BookActions.jsx';

export default function BookCard({ libro, onUpdated, onDeleted }) {
  return (
    <article className={`tarjeta ${libro.disponible ? '' : 'tarjeta-prestada'}`}>
      <div className="tarjeta-cabecera">
        <h3>{libro.titulo}</h3>
        <EstadoBadge disponible={libro.disponible} />
      </div>
      <p className="autor">{libro.autor}</p>
      <p className="meta">
        {libro.categoria || 'sin categoría'}{libro.anio ? ` · ${libro.anio}` : ''}
      </p>
      {!libro.disponible && <p className="prestamo">Prestado a {libro.prestadoA}</p>}
      <BookActions libro={libro} onUpdated={onUpdated} onDeleted={onDeleted} mostrarVer />
    </article>
  );
}
