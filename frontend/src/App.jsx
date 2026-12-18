import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Catalogo from './pages/Catalogo.jsx';
import DetalleLibro from './pages/DetalleLibro.jsx';
import FormularioLibro from './pages/FormularioLibro.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/libros/nuevo" element={<FormularioLibro />} />
          <Route path="/libros/:id" element={<DetalleLibro />} />
          <Route path="/libros/:id/editar" element={<FormularioLibro />} />
          <Route path="*" element={<p className="mensaje error">Página no encontrada</p>} />
        </Routes>
      </main>
    </>
  );
}
