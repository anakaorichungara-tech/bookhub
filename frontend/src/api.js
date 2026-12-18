const BASE = 'http://localhost:3001/api/libros';

async function pedir(url, opciones = {}) {
  let res;
  try {
    res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...opciones,
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido el backend?');
  }
  const datos = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(datos.error || 'Error inesperado');
  return datos;
}

export const api = {
  listar: (filtros = {}) => {
    const params = new URLSearchParams();
    Object.entries(filtros).forEach(([k, v]) => v !== '' && params.set(k, v));
    return pedir(`${BASE}?${params.toString()}`);
  },
  resumen: () => pedir(`${BASE}/resumen`),
  obtener: (id) => pedir(`${BASE}/${id}`),
  crear: (libro) => pedir(BASE, { method: 'POST', body: JSON.stringify(libro) }),
  actualizar: (id, libro) =>
    pedir(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(libro) }),
  eliminar: (id) => pedir(`${BASE}/${id}`, { method: 'DELETE' }),
  prestar: (id, prestadoA) =>
    pedir(`${BASE}/${id}/prestar`, { method: 'PUT', body: JSON.stringify({ prestadoA }) }),
  devolver: (id) => pedir(`${BASE}/${id}/devolver`, { method: 'PUT' }),
};
