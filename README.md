# 📚 BookHub — Catálogo de Biblioteca con Préstamos

Aplicación web full stack para administrar el catálogo de una biblioteca y controlar qué libros están disponibles o prestados. Proyecto final de **Tecnologías Emergentes**.

## Funcionalidades

- Listar libros indicando si están disponibles o prestados
- Ver detalle de un libro en una vista aparte
- Crear, editar y eliminar libros (con validación y confirmación)
- Buscar por título o autor
- Filtrar por categoría y disponibilidad
- Prestar libros (nombre del lector + fecha) y devolverlos
- Contadores de total, disponibles y prestados

## Tecnologías usadas

- **Frontend:** React 18, React Router, Vite, CSS propio (Flexbox y Grid)
- **Backend:** Node.js, Express, cors
- **Persistencia:** archivo JSON (`backend/data/libros.json`)

## Estructura

```
bookhub/
├── backend/
│   ├── data/libros.json
│   ├── routes/libros.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/   (Navbar, BookCard, BookList, SearchBar, BookForm, ...)
    │   ├── pages/        (Catalogo, DetalleLibro, FormularioLibro)
    │   ├── api.js
    │   └── App.jsx
    └── package.json
```

## Instalación y ejecución

Se necesitan **dos terminales**.

### Backend (puerto 3001)

```bash
cd backend
npm install
npm start
```

### Frontend (puerto 5173)

```bash
cd frontend
npm install
npm start
```

Abre http://localhost:5173

## Endpoints de la API

| Método | Ruta | Función |
|--------|------|---------|
| GET | `/api/libros` | Listar libros (`?buscar=`, `?categoria=`, `?disponible=true\|false`) |
| GET | `/api/libros/resumen` | Contadores: total, disponibles, prestados |
| GET | `/api/libros/:id` | Obtener un libro |
| POST | `/api/libros` | Crear un libro |
| PUT | `/api/libros/:id` | Actualizar un libro |
| DELETE | `/api/libros/:id` | Eliminar un libro |
| PUT | `/api/libros/:id/prestar` | Prestar un libro (body: `{ "prestadoA": "Nombre" }`) |
| PUT | `/api/libros/:id/devolver` | Devolver un libro |

Códigos de estado: 200, 201, 400 (datos inválidos), 404 (no encontrado), 409 (libro ya prestado / ya disponible) y 500.

## Autor

Proyecto individual — Tecnologías Emergentes.
