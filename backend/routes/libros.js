const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const ARCHIVO = path.join(__dirname, '..', 'data', 'libros.json');

// ---------- Persistencia en archivo JSON ----------
const leerLibros = () => JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'));
const guardarLibros = (libros) =>
  fs.writeFileSync(ARCHIVO, JSON.stringify(libros, null, 2));

// ---------- Validación ----------
function validarLibro(body) {
  const errores = [];
  const titulo = typeof body.titulo === 'string' ? body.titulo.trim() : '';
  const autor = typeof body.autor === 'string' ? body.autor.trim() : '';

  if (!titulo) errores.push('El título es obligatorio');
  if (!autor) errores.push('El autor es obligatorio');

  let anio = null;
  if (body.anio !== undefined && body.anio !== null && body.anio !== '') {
    anio = Number(body.anio);
    const maximo = new Date().getFullYear() + 1;
    if (!Number.isInteger(anio) || anio < 0 || anio > maximo) {
      errores.push('El año debe ser un número válido');
    }
  }

  return {
    errores,
    datos: {
      titulo,
      autor,
      categoria: (body.categoria || '').toString().trim().toLowerCase(),
      anio,
      descripcion: (body.descripcion || '').toString().trim(),
    },
  };
}

// ---------- Rutas ----------

// Contadores (se define antes de /:id)
router.get('/resumen', (req, res) => {
  try {
    const libros = leerLibros();
    const disponibles = libros.filter((l) => l.disponible).length;
    res.json({
      total: libros.length,
      disponibles,
      prestados: libros.length - disponibles,
    });
  } catch (e) {
    res.status(500).json({ error: 'Error al leer el catálogo' });
  }
});

// Listar con filtros: ?buscar= ?categoria= ?disponible=
router.get('/', (req, res) => {
  try {
    let libros = leerLibros();
    const { buscar, categoria, disponible } = req.query;

    if (buscar) {
      const q = buscar.toLowerCase();
      libros = libros.filter(
        (l) =>
          l.titulo.toLowerCase().includes(q) || l.autor.toLowerCase().includes(q)
      );
    }
    if (categoria) {
      libros = libros.filter((l) => l.categoria === categoria.toLowerCase());
    }
    if (disponible === 'true' || disponible === 'false') {
      libros = libros.filter((l) => l.disponible === (disponible === 'true'));
    }
    res.status(200).json(libros);
  } catch (e) {
    res.status(500).json({ error: 'Error al leer el catálogo' });
  }
});

// Obtener uno
router.get('/:id', (req, res) => {
  try {
    const libro = leerLibros().find((l) => l.id === Number(req.params.id));
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
    res.status(200).json(libro);
  } catch (e) {
    res.status(500).json({ error: 'Error al leer el catálogo' });
  }
});

// Crear
router.post('/', (req, res) => {
  try {
    const { errores, datos } = validarLibro(req.body || {});
    if (errores.length) return res.status(400).json({ error: errores.join('. ') });

    const libros = leerLibros();
    const id = libros.reduce((max, l) => Math.max(max, l.id), 0) + 1;
    const nuevo = {
      id,
      ...datos,
      disponible: true,
      prestadoA: '',
      fechaPrestamo: '',
    };
    libros.push(nuevo);
    guardarLibros(libros);
    res.status(201).json(nuevo);
  } catch (e) {
    res.status(500).json({ error: 'Error al crear el libro' });
  }
});

// Actualizar
router.put('/:id', (req, res) => {
  try {
    const libros = leerLibros();
    const i = libros.findIndex((l) => l.id === Number(req.params.id));
    if (i === -1) return res.status(404).json({ error: 'Libro no encontrado' });

    const { errores, datos } = validarLibro(req.body || {});
    if (errores.length) return res.status(400).json({ error: errores.join('. ') });

    // El estado del préstamo no se cambia desde aquí
    libros[i] = { ...libros[i], ...datos };
    guardarLibros(libros);
    res.status(200).json(libros[i]);
  } catch (e) {
    res.status(500).json({ error: 'Error al actualizar el libro' });
  }
});

// Eliminar
router.delete('/:id', (req, res) => {
  try {
    const libros = leerLibros();
    const i = libros.findIndex((l) => l.id === Number(req.params.id));
    if (i === -1) return res.status(404).json({ error: 'Libro no encontrado' });

    const [eliminado] = libros.splice(i, 1);
    guardarLibros(libros);
    res.status(200).json({ mensaje: 'Libro eliminado', libro: eliminado });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar el libro' });
  }
});

// Prestar
router.put('/:id/prestar', (req, res) => {
  try {
    const libros = leerLibros();
    const libro = libros.find((l) => l.id === Number(req.params.id));
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });

    const nombre =
      typeof req.body?.prestadoA === 'string' ? req.body.prestadoA.trim() : '';
    if (!nombre) {
      return res.status(400).json({ error: 'El nombre del lector es obligatorio' });
    }
    if (!libro.disponible) {
      return res
        .status(409)
        .json({ error: `El libro ya está prestado a ${libro.prestadoA}` });
    }

    libro.disponible = false;
    libro.prestadoA = nombre;
    libro.fechaPrestamo = new Date().toISOString();
    guardarLibros(libros);
    res.status(200).json(libro);
  } catch (e) {
    res.status(500).json({ error: 'Error al prestar el libro' });
  }
});

// Devolver
router.put('/:id/devolver', (req, res) => {
  try {
    const libros = leerLibros();
    const libro = libros.find((l) => l.id === Number(req.params.id));
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
    if (libro.disponible) {
      return res.status(409).json({ error: 'El libro ya está disponible' });
    }

    libro.disponible = true;
    libro.prestadoA = '';
    libro.fechaPrestamo = '';
    guardarLibros(libros);
    res.status(200).json(libro);
  } catch (e) {
    res.status(500).json({ error: 'Error al devolver el libro' });
  }
});

module.exports = router;
