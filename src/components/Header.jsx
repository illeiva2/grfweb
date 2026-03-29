import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header-scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <div className="logo">
          <a href="/">
            <span className="logo-text">GRUPO</span>
            <span className="logo-text-bold">FORZANI</span>
          </a>
        </div>
        
        <div className={`nav-wrapper ${isMobileMenuOpen ? 'open' : ''}`}>
          <nav className="nav-menu">
            <ul>
              <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
              <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>La Empresa</a></li>
              <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Unidades de Negocio</a></li>
              <li><a href="#news" onClick={() => setIsMobileMenuOpen(false)}>Noticias</a></li>
              <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contacto</a></li>
            </ul>
          </nav>

          <div className="header-actions">
            <a href="#" className="extranet-link">Extranet Clientes</a>
          </div>
        </div>

        <button 
          className="mobile-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
};

export default Header;
