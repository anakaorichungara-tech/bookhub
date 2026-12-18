import { useState } from 'react';

const CATEGORIAS = ['novela', 'ciencia', 'historia', 'tecnología', 'fantasía'];
const VACIO = { titulo: '', autor: '', categoria: '', anio: '', descripcion: '' };

export default function BookForm({ inicial, onSubmit, enviando }) {
  const [datos, setDatos] = useState({ ...VACIO, ...inicial });
  const [errores, setErrores] = useState({});

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const validar = () => {
    const e = {};
    if (!datos.titulo.trim()) e.titulo = 'El título es obligatorio';
    if (!datos.autor.trim()) e.autor = 'El autor es obligatorio';
    if (datos.anio !== '' && datos.anio !== null) {
      const n = Number(datos.anio);
      if (!Number.isInteger(n) || n < 0 || n > new Date().getFullYear() + 1) {
        e.anio = 'El año debe ser un número válido';
      }
    }
    return e;
  };

  const enviar = (e) => {
    e.preventDefault();
    const errs = validar();
    setErrores(errs);
    if (Object.keys(errs).length) return;
    onSubmit({
      ...datos,
      anio: datos.anio === '' || datos.anio === null ? null : Number(datos.anio),
    });
  };

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <label>
        Título *
        <input name="titulo" value={datos.titulo} onChange={cambiar} />
        {errores.titulo && <small className="error-campo">{errores.titulo}</small>}
      </label>
      <label>
        Autor *
        <input name="autor" value={datos.autor} onChange={cambiar} />
        {errores.autor && <small className="error-campo">{errores.autor}</small>}
      </label>
      <div className="fila">
        <label>
          Categoría
          <select name="categoria" value={datos.categoria} onChange={cambiar}>
            <option value="">Selecciona...</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Año
          <input name="anio" value={datos.anio ?? ''} onChange={cambiar} inputMode="numeric" />
          {errores.anio && <small className="error-campo">{errores.anio}</small>}
        </label>
      </div>
      <label>
        Descripción
        <textarea name="descripcion" rows="4" value={datos.descripcion} onChange={cambiar} />
      </label>
      <button className="btn primario" type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  );
}
