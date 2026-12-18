export default function Loading({ texto = 'Cargando...' }) {
  return <p className="mensaje cargando">⏳ {texto}</p>;
}
