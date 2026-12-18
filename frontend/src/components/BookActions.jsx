import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ErrorMessage from './ErrorMessage.jsx';

// Botones de editar / eliminar / prestar / devolver (se reutiliza en tarjeta y detalle)
export default function BookActions({ libro, onUpdated, onDeleted, mostrarVer = false }) {
  const [prestando, setPrestando] = useState(false);
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [ocupado, setOcupado] = useState(false);

  const ejecutar = async (accion) => {
    setError('');
    setOcupado(true);
    try {
      await accion();
    } catch (e) {
      setError(e.message);
    } finally {
      setOcupado(false);
    }
  };

  const prestar = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return setError('Escribe el nombre de quien se lleva el libro');
    ejecutar(async () => {
      const actualizado = await api.prestar(libro.id, nombre.trim());
      setPrestando(false);
      setNombre('');
      onUpdated(actualizado);
    });
  };

  const devolver = () =>
    ejecutar(async () => onUpdated(await api.devolver(libro.id)));

  const eliminar = () => {
    if (!window.confirm(`¿Eliminar "${libro.titulo}"? Esta acción no se puede deshacer.`)) return;
    ejecutar(async () => {
      await api.eliminar(libro.id);
      onDeleted(libro.id);
    });
  };

  return (
    <div className="acciones">
      <div className="botones">
        {mostrarVer && <Link className="btn" to={`/libros/${libro.id}`}>Ver</Link>}
        <Link className="btn" to={`/libros/${libro.id}/editar`}>Editar</Link>
        {libro.disponible ? (
          <button className="btn primario" disabled={ocupado} onClick={() => setPrestando(!prestando)}>
            Prestar
          </button>
        ) : (
          <button className="btn primario" disabled={ocupado} onClick={devolver}>
            Devolver
          </button>
        )}
        <button className="btn peligro" disabled={ocupado} onClick={eliminar}>Eliminar</button>
      </div>

      {prestando && libro.disponible && (
        <form className="form-prestamo" onSubmit={prestar}>
          <input
            type="text"
            placeholder="Nombre del lector"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            autoFocus
          />
          <button className="btn primario" type="submit" disabled={ocupado}>Confirmar</button>
        </form>
      )}
      <ErrorMessage mensaje={error} />
    </div>
  );
}
