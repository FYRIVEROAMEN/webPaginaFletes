import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Truck } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Truck size={32} color={isScrolled ? 'var(--primary)' : 'var(--white)'} />
          <span style={{ color: isScrolled ? 'var(--secondary)' : 'var(--white)'}}>Fletes Luis</span>
        </Link>

        <div className="navbar-links desktop-only">
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Flota y Precios</Link>
          <Link to="/contacto" className="btn btn-primary">Contacto</Link>
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? 
            <X size={28} color={isScrolled ? 'var(--secondary)' : 'var(--white)'} /> : 
            <Menu size={28} color={isScrolled ? 'var(--secondary)' : 'var(--white)'} />
          }
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu animate-fade-in">
          <Link to="/" onClick={closeMenu}>Inicio</Link>
          <Link to="/servicios" onClick={closeMenu}>Flota y Precios</Link>
          <Link to="/contacto" onClick={closeMenu} className="mt-4 btn btn-primary w-full">Contactanos</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
