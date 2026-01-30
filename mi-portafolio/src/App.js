import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Importamos las páginas
import Home from "../src/pages/home"; 
import Proyectos from "../src/pages/Proyectos";
import Curriculum from "../src/pages/curriculum";
function App() {
  return (
    <Router>
      <div className="contenedor-principal">
        {/* Tu Nav tipo Isla de Figma */}
        <nav className="navbar">
          <Link to="/" className="nav-link">INICIO</Link>
          <Link to="/proyectos" className="nav-link">PROYECTOS</Link>
          <Link to="/curriculum" className="nav-link">CURRICULUM</Link>
        </nav>

        {/* Definición de Rutas */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/curriculum" element={<Curriculum />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;