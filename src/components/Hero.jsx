import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import './Hero.css';

const Hero = () => {

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content animate-fade-in">
        <div className="hero-text">
          <h1>Tu carga en <span>buenas manos</span></h1>
          <p>
            Especialistas en fletes y mudanzas. Servicio profesional, seguro y rápido
            para particulares y empresas. Llevamos tus cosas a donde necesites.
          </p>
          <div className="hero-buttons">
            <Link to="/contacto" className="btn btn-primary">
              Pedir Presupuesto <ArrowRight size={20} />
            </Link>
            <a href="tel:+541112345678" className="btn btn-outline hero-btn-outline">
              <Phone size={20} /> Llamanos Ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
