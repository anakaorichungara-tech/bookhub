import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import EstadoBadge from '../components/EstadoBadge.jsx';
import BookActions from '../components/BookActions.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function DetalleLibro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [libro, setLibro] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setCargando(true);
    api
      .obtener(id)
      .then((l) => { setLibro(l); setError(''); })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) return <Loading />;
  if (error) {
    return (
      <>
        <ErrorMessage mensaje={error} />
        <Link className="btn" to="/">← Volver al catálogo</Link>
      </>
    );
  }

  const fecha = libro.fechaPrestamo
    ? new Date(libro.fechaPrestamo).toLocaleDateString('es')
    : '';

  return (
    <article className="detalle">
      <Link className="volver" to="/">← Volver al catálogo</Link>
      <div className="tarjeta-cabecera">
        <h1>{libro.titulo}</h1>
        <EstadoBadge disponible={libro.disponible} />
      </div>
      <p className="autor">{libro.autor}</p>
      <dl className="datos">
        <dt>Categoría</dt><dd>{libro.categoria || '—'}</dd>
        <dt>Año</dt><dd>{libro.anio ?? '—'}</dd>
        <dt>Descripción</dt><dd>{libro.descripcion || '—'}</dd>
        {!libro.disponible && (
          <>
            <dt>Prestado a</dt><dd>{libro.prestadoA}</dd>
            <dt>Fecha de préstamo</dt><dd>{fecha}</dd>
          </>
        )}
      </dl>
      <BookActions libro={libro} onUpdated={setLibro} onDeleted={() => navigate('/')} />
    </article>
  );
}
