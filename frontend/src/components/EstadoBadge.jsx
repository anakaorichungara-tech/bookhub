export default function EstadoBadge({ disponible }) {
  return (
    <span className={`badge ${disponible ? 'disponible' : 'prestado'}`}>
      {disponible ? 'Disponible' : 'Prestado'}
    </span>
  );
}
