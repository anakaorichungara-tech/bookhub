import { useEffect, useState } from 'react';
import { api } from '../api.js';
import SearchBar from '../components/SearchBar.jsx';
import BookList from '../components/BookList.jsx';
import Contadores from '../components/Contadores.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function Catalogo() {
  const [libros, setLibros] = useState([]);
  const [resumen, setResumen] = useState(null);
  const [filtros, setFiltros] = useState({ buscar: '', categoria: '', disponible: '' });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Recarga la lista cuando cambian los filtros (con pequeña espera al escribir)
  useEffect(() => {
    let cancelado = false;
    setCargando(true);
    const t = setTimeout(async () => {
      try {
        const [lista, res] = await Promise.all([api.listar(filtros), api.resumen()]);
        if (cancelado) return;
        setLibros(lista);
        setResumen(res);
        setError('');
      } catch (e) {
        if (!cancelado) setError(e.message);
      } finally {
        if (!cancelado) setCargando(false);
      }
    }, 250);
    return () => {
      cancelado = true;
      clearTimeout(t);
    };
  }, [filtros]);

  const refrescarResumen = () => api.resumen().then(setResumen).catch(() => {});

  const alActualizar = (libro) => {
    setLibros((prev) => prev.map((l) => (l.id === libro.id ? libro : l)));
    refrescarResumen();
  };
  const alEliminar = (id) => {
    setLibros((prev) => prev.filter((l) => l.id !== id));
    refrescarResumen();
  };

  return (
    <>
      <h1>Catálogo</h1>
      <Contadores resumen={resumen} />
      <SearchBar filtros={filtros} onChange={setFiltros} />
      <ErrorMessage mensaje={error} />
      {cargando ? (
        <Loading />
      ) : (
        !error && <BookList libros={libros} onUpdated={alActualizar} onDeleted={alEliminar} />
      )}
    </>
  );
}
