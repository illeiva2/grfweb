import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Establecimiento Don Leandro',
      description: 'Especialistas en Agricultura y Ganadería, logrando altos estándares productivos en ambas actividades.',
      image: '/uploads/ganaderia.png',
      icon: '🐄'
    },
    {
      id: 2,
      title: 'Roberto Forzani S.A.',
      description: 'Desarrollo corporativo en Agronegocios y agricultura intensiva.',
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '💼'
    },
    {
      id: 3,
      title: 'Roberto Forzani',
      description: 'Productor agrícola enfocado en la maximización de rinde y sustentabilidad.',
      image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🚜'
    },
    {
      id: 4,
      title: 'Molino Forzani',
      description: 'Molino de trigo. Acondicionamiento y procesamiento para asegurar la calidad.',
      image: '/uploads/trigo.png',
      icon: '🌾'
    },
    {
      id: 5,
      title: 'CREATEX',
      description: 'Cooperativa textil de mujeres, generando oportunidades y desarrollo de alta calidad.',
      image: '/uploads/createx.png',
      icon: '🧵'
    },
    {
      id: 6,
      title: 'Sud American Merchants',
      description: 'Compañía radicada en EEUU, ampliando nuestras fronteras comerciales.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🌎'
    },
    {
      id: 7,
      title: 'Fundación Leandro Forzani',
      description: 'Escuela y centro educativo para el progreso de nuestra comunidad rural.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🏫'
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-header">
          <span className="subtitle">Líneas de Producción</span>
          <h2 className="title">Unidades de Negocio</h2>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-image-wrapper">
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-icon-badge">{service.icon}</div>
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <a href="#contact" className="service-link">
                  Saber más 
                  <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
