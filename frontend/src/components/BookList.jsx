import BookCard from './BookCard.jsx';

export default function BookList({ libros, onUpdated, onDeleted }) {
  if (libros.length === 0) {
    return <p className="mensaje">No se encontraron libros con esos criterios.</p>;
  }
  return (
    <section className="lista">
      {libros.map((l) => (
        <BookCard key={l.id} libro={l} onUpdated={onUpdated} onDeleted={onDeleted} />
      ))}
    </section>
  );
}
