const CATEGORIAS = ['novela', 'ciencia', 'historia', 'tecnología', 'fantasía'];

export default function SearchBar({ filtros, onChange }) {
  const cambiar = (e) => onChange({ ...filtros, [e.target.name]: e.target.value });

  return (
    <div className="filtros">
      <input
        type="search"
        name="buscar"
        placeholder="Buscar por título o autor..."
        value={filtros.buscar}
        onChange={cambiar}
      />
      <select name="categoria" value={filtros.categoria} onChange={cambiar}>
        <option value="">Todas las categorías</option>
        {CATEGORIAS.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select name="disponible" value={filtros.disponible} onChange={cambiar}>
        <option value="">Todos</option>
        <option value="true">Disponibles</option>
        <option value="false">Prestados</option>
      </select>
    </div>
  );
}
