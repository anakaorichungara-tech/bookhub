import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import BookForm from '../components/BookForm.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

export default function FormularioLibro() {
  const { id } = useParams(); // si existe id => editar
  const editando = Boolean(id);
  const navigate = useNavigate();
  const [inicial, setInicial] = useState(null);
  const [cargando, setCargando] = useState(editando);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editando) return;
    api
      .obtener(id)
      .then(setInicial)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id, editando]);

  const guardar = async (datos) => {
    setEnviando(true);
    setError('');
    try {
      const libro = editando ? await api.actualizar(id, datos) : await api.crear(datos);
      navigate(`/libros/${libro.id}`);
    } catch (e) {
      setError(e.message);
      setEnviando(false);
    }
  };

  if (cargando) return <Loading />;
  if (editando && !inicial) return <ErrorMessage mensaje={error} />;

  return (
    <>
      <h1>{editando ? 'Editar libro' : 'Nuevo libro'}</h1>
      <ErrorMessage mensaje={error} />
      <BookForm inicial={inicial || {}} onSubmit={guardar} enviando={enviando} />
    </>
  );
}
