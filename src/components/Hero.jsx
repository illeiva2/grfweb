import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        {/* We use an Unsplash image matching the wheat theme for development, replacing the old 2015 image */}
        <img 
          src="/uploads/slider-home-1.jpg" 
          alt="Campos de trigo Forzani" 
          className="hero-image"
        />
      </div>

      <div className="container hero-content">
        <div className="hero-text-content glass-panel">
          <div className="badge">Tradición desde 1984</div>
          <h1 className="hero-title">
            Pasión por la Tierra.<br/>
            <span className="accent-text">Innovación en el Campo.</span>
          </h1>
          <p className="hero-subtitle">
            Dedicados a la producción agrícola, comercialización de cereales y oleaginosas, y explotación ganadera en Argentina.
          </p>
          <div className="hero-actions">
            <a href="#about" className="btn btn-primary">Conózcanos</a>
            <a href="#services" className="btn btn-secondary">Unidades de Negocio</a>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-item glass-panel">
            <h3 className="stat-number">100K+</h3>
            <p className="stat-label">Ton de Red</p>
          </div>
          <div className="stat-item glass-panel">
            <h3 className="stat-number">40</h3>
            <p className="stat-label">Años de Historia</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
