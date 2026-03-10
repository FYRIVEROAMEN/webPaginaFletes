import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Home } from 'lucide-react';
import './Services.css';

const Services = () => {
  return (
    <section id="servicios" className="section bg-light">
      <div className="container">
        <h2 className="section-title">¿Qué <span>necesitas?</span></h2>
        
        <div className="services-grid">
          <div className="service-card animate-fade-in">
            <div className="service-icon flete-icon">
              <Package size={48} color="var(--secondary)" />
            </div>
            <h3>Fletes</h3>
            <p>Ideal para cuando tenés que trasladar algunos objetos, electrodomésticos o muebles sueltos de un punto a otro. Rapidez y cuidado garantizados.</p>
            <ul className="service-features">
              <li>✓ Entregas express</li>
              <li>✓ Traslado de compras online</li>
              <li>✓ Movimiento de cajas</li>
            </ul>
            <Link to="/servicios" className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }}>
              Ver tarifas
            </Link>
          </div>

          <div className="service-card animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="service-icon mudanza-icon">
              <Home size={48} color="var(--white)" />
            </div>
            <h3>Mudanzas</h3>
            <p>Servicio integral para cambiarte de casa, departamento u oficina. Contamos con personal capacitado y vehículos de gran capacidad.</p>
            <ul className="service-features">
              <li>✓ Personal carga/descarga opcional</li>
              <li>✓ Trabajos por soga (opcional)</li>
              <li>✓ Cuidado de objetos frágiles</li>
            </ul>
            <Link to="/servicios" className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }}>
              Ver tarifas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
