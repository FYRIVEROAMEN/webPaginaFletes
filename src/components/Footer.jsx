import React from 'react';
import { Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Truck size={32} color="var(--primary)" />
          <span>Fletes Luis</span>
        </div>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Fletes Luis. Todos los derechos reservados.
        </p>
        <div className="footer-links">
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Flota</Link>
          <Link to="/contacto">Contacto</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
