import React from 'react';
import './Classifieds.css';

const Classifieds = () => {
  const items = [
    {
      id: 1,
      title: 'Tractor John Deere 8320R',
      type: 'Venta',
      year: '2016',
      desc: 'Excelente estado. 5000 horas de uso. Mantenimiento oficial.',
      price: 'Consultar',
      image: '/uploads/background-oficina.jpg'
    },
    {
      id: 2,
      title: 'Camión Scania G360',
      type: 'Venta',
      year: '2018',
      desc: 'Rodado excelente. Neumáticos al 80%. Listo para transferir.',
      price: 'Consultar',
      image: '/uploads/taller-background-1.jpg'
    },
    {
      id: 3,
      title: 'Sembradora Agrometal TX Mega',
      type: 'Venta',
      year: '2019',
      desc: '16 surcos a 52cm. Monitor de siembra incluido. Muy cuidada.',
      price: 'Consultar',
      image: '/uploads/granosoja.jpg'
    }
  ];

  return (
    <section className="classifieds-section" id="classifieds">
      <div className="container">
        <div className="classifieds-banner glass-panel">
          <div className="classifieds-info">
            <span className="subtitle">Maquinaria y Equipos</span>
            <h2 className="title">Clasificados</h2>
            <p className="classifieds-desc">Equipos usados, herramientas y vehículos de nuestra propia flota en excelente estado comprobable.</p>
          </div>
          
          <div className="classifieds-list">
            {items.map((item) => (
              <div className="classified-item" key={item.id}>
                <div className="classified-img-box">
                  <img src={item.image} alt={item.title} />
                  <span className="classified-tag">{item.type}</span>
                </div>
                <div className="classified-details">
                  <h4>{item.title}</h4>
                  <div className="classified-meta">
                    <span>Año: {item.year}</span>
                    <span className="dot">•</span>
                    <span className="price-tag">{item.price}</span>
                  </div>
                  <p>{item.desc}</p>
                  <a href="#contact" className="classified-btn">Me interesa</a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="classifieds-footer">
            <a href="#" className="btn btn-primary">Ver Catálogo Completo</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Classifieds;
