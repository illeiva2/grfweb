import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        
        <div className="footer-col">
          <div className="footer-logo">
            <span className="logo-text">GRUPO</span>
            <span className="logo-text-bold">FORZANI</span>
          </div>
          <p className="footer-desc">
            Empresa pionera en agronegocios dedicada a la producción agrícola, comercialización de cereales y oleaginosas, y ganadería.
          </p>
          <div className="social-links">
            <a href="https://www.facebook.com/pages/Grupo-Roberto-Forzani/155902221094068" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-icon">f</a>
            <a href="https://www.instagram.com/forzanigrupo/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-icon">ig</a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contacto</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📍</span>
              <span>Rivadavia 212, Esmeralda, Santa Fe, Argentina</span>
            </li>
            <li>
              <span className="contact-icon">📞</span>
              <span>03492 - 498159</span>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <a href="mailto:info@robertoforzani.com">info@robertoforzani.com</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Enlaces Rápidos</h4>
          <ul className="footer-links">
            <li><a href="#about">La Empresa</a></li>
            <li><a href="#services">Unidades de Negocio</a></li>
            <li><a href="#news">Noticias y Novedades</a></li>
            <li><a href="#contact">Información Útil</a></li>
            <li><a href="/extranet">Extranet Clientes</a></li>
          </ul>
        </div>
        
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} Grupo Comercial Roberto Forzani. Todos los derechos reservados.</p>
          <p className="developer-tag">Desarrollo Moderno</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
