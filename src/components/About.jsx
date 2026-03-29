import React, { useState, useEffect } from 'react';
import { client } from '../sanityClient';
import './About.css';

const mockGalleries = [
  {
    id: 'agricultura',
    title: '🌾 Agricultura',
    description: 'Nuestros campos sembrados con la última tecnología en precisión.',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586771107445-d3afeb0dece5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ganaderia',
    title: '🐄 Ganadería',
    description: 'Planteles bovinos desarrollados bajo estrictos estándares de sanidad y genética.',
    images: [
      'https://images.unsplash.com/photo-1544485305-b072cdaf2a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1570762145328-3e4010da52b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596434451000-84c6806a6e78?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'agronegocios',
    title: '💼 Agronegocios',
    description: 'El motor que impulsa nuestras transacciones, logística y crecimiento corporativo.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  }
];

const About = () => {
  const [galleries, setGalleries] = useState(mockGalleries);
  const [activeTabId, setActiveTabId] = useState(mockGalleries[0].id);

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        const query = `*[_type == "gallery"] | order(_createdAt asc) {
          "id": slug.current,
          title,
          description,
          "images": images[].asset->url
        }`;
        
        const data = await client.fetch(query);
        
        // Solo sobreescribimos los mocks si Sanity tiene datos reales cargados.
        if (data && data.length > 0) {
          setGalleries(data);
          setActiveTabId(data[0].id);
        }
      } catch (error) {
        console.error("Error fetching Sanity galleries:", error);
      }
    };
    
    fetchGalleries();
  }, []);

  const activeGallery = galleries.find(g => g.id === activeTabId) || galleries[0];

  return (
    <section className="about-section" id="about">
      {/* Información Histórica (Existente y Adaptada) */}
      <div className="container about-container mb-large">
        <div className="about-content">
          <div className="section-header">
            <span className="subtitle">Nuestra Historia</span>
            <h2 className="title">
              Grupo Comercial<br/>
              <span className="accent-text">Roberto Forzani</span>
            </h2>
          </div>
          <div className="about-text">
            <p className="lead-text">
              Formado por las firmas: Establecimiento Don Leandro SA, Roberto Forzani SA, Roberto F. Forzani, Molino Esmeralda SRL, Cooperativa Textil CREATEX, Alimentos Forzani y Fundación Leandro Forzani.
            </p>
            <p>
              Nos dedicamos con pasión a la producción agrícola, comercialización de cereales y oleaginosas, y explotación ganadera. Desarrollamos un nivel de actividades que consiste en la autoprovisión de prácticamente todos los servicios necesarios para llevar adelante nuestros distintos procesos productivos.
            </p>
            
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">🚀</div>
                <div className="feature-text">Operativa Centralizada</div>
              </div>
              <div className="feature">
                <div className="feature-icon">🤝</div>
                <div className="feature-text">Compromiso Comunitario</div>
              </div>
              <div className="feature">
                <div className="feature-icon">📈</div>
                <div className="feature-text">Crecimiento Sostenido</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="about-image-wrapper">
          <div className="about-image-decoration"></div>
          <img 
            src="https://images.unsplash.com/photo-1560493676-04071c5f467b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Instalaciones Grupo Forzani" 
            className="about-image"
          />
          <div className="experience-badge glass-panel">
            <span className="years">Más de</span>
            <span className="number">40</span>
            <span className="text">Años de Trayectoria</span>
          </div>
        </div>
      </div>

      {/* NUEVA SECCIÓN DINÁMICA: Galerías CMS-ready */}
      <div className="container gallery-container">
        <div className="section-header text-center">
          <span className="subtitle">Nuestras Áreas (CMS Demo)</span>
          <h3 className="title">Conoce lo que hacemos</h3>
          <p className="gallery-intro-text">Selecciona una categoría para ver nuestras instalaciones y trabajos de campo.</p>
        </div>

        <div className="gallery-tabs">
          {galleries.map((gallery) => (
            <button 
              key={gallery.id}
              className={`tab-btn ${activeTabId === gallery.id ? 'active' : ''}`}
              onClick={() => setActiveTabId(gallery.id)}
            >
              {gallery.title}
            </button>
          ))}
        </div>

        <div className="gallery-content">
          <div className="gallery-header">
            <h4>{activeGallery.title.split(' ')[1]}</h4> {/* Remueve el emoji para el titulo grande */}
            <p>{activeGallery.description}</p>
          </div>
          
          <div className="gallery-grid">
            {activeGallery.images.map((imgSrc, index) => (
              <div className="gallery-item" key={index} style={{ animationDelay: `${index * 100}ms` }}>
                <img src={imgSrc} alt={`${activeGallery.title} ${index + 1}`} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span className="overlay-icon">🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="cms-note">
          <span className="cms-note-icon">ℹ️</span>
          Estas galerías estarán conectadas a <b>Sanity CMS</b>, permitiendo subir fotos dinámicamente sin tocar código.
        </div>
      </div>
    </section>
  );
};

export default About;
