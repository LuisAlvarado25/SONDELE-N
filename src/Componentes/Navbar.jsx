import { useState } from 'react';
import logo from '../assets/SONLOGO.png';
import './Navbar.css';
import { Link } from 'react-router-dom';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="nav-logo" />

      <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      <div className={`nav-links ${isOpen ? 'active' : ''}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>INICIO</Link>
        <Link to="/articulos" onClick={() => setIsOpen(false)}>ARTÍCULOS</Link>
        <Link to="/conocenos" onClick={() => setIsOpen(false)}>CONÓCENOS</Link>
        <Link to="/Contacto" onClick={() => setIsOpen(false)}>CONTACTO</Link>
      </div>
    </nav>
  );
};

export default Navbar;

