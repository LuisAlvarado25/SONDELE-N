import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Componentes/Navbar';
import Inicio from './Componentes/Inicio';
import Articulos from './Componentes/Articulos';
import ArticuloDetalle from './Componentes/ArticuloDetalle';
import Conocenos from './Componentes/Conocenos';
import Contacto from './Componentes/Contacto';
function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ paddingTop: '90px' }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/articulos" element={<Articulos />} />
          <Route path="/articulo/:id" element={<ArticuloDetalle />} />
          <Route path="/conocenos" element={<Conocenos />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
