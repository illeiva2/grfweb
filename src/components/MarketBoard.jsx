import React from 'react';
import './MarketBoard.css';

const MarketBoard = () => {
  const marketData = [
    { id: 1, crop: 'Soja', price: '280.000', currency: 'ARS', trend: 'up', var: '+1.5%' },
    { id: 2, crop: 'Maíz', price: '160.500', currency: 'ARS', trend: 'down', var: '-0.3%' },
    { id: 3, crop: 'Trigo', price: '210.000', currency: 'ARS', trend: 'up', var: '+2.1%' },
    { id: 4, crop: 'Sorgo', price: '145.000', currency: 'ARS', trend: 'neutral', var: '0.0%' },
    { id: 5, crop: 'Girasol', price: '320.000', currency: 'ARS', trend: 'up', var: '+0.8%' },
  ];

  return (
    <section className="market-board-section" id="market">
      <div className="container">
        <div className="market-header">
          <span className="subtitle">Cotizaciones</span>
          <h2 className="title">Pizarra y Mercados</h2>
          <p className="market-desc">Precios orientativos de mercado disponibles actualizados al día de hoy. Para fijar un valor o asegurar su cupo, por favor póngase en contacto con nuestro equipo comercial.</p>
        </div>

        <div className="market-glass-panel">
          <div className="market-table-container">
            <table className="market-table">
              <thead>
                <tr>
                  <th>Cereal / Oleaginosa</th>
                  <th>Precio Estimado</th>
                  <th>Variación</th>
                  <th>Tendencia</th>
                </tr>
              </thead>
              <tbody>
                {marketData.map((item) => (
                  <tr key={item.id} className="market-row">
                    <td className="crop-name">
                      <span className="crop-icon">🌾</span>
                      {item.crop}
                    </td>
                    <td className="crop-price">
                      {item.currency} <span className="price-value">{item.price}</span>
                    </td>
                    <td className={`crop-var var-${item.trend}`}>
                      {item.var}
                    </td>
                    <td className="crop-trend">
                      {item.trend === 'up' && <span className="trend-icon up">↗</span>}
                      {item.trend === 'down' && <span className="trend-icon down">↘</span>}
                      {item.trend === 'neutral' && <span className="trend-icon neutral">→</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="market-actions">
            <a href="#contact" className="btn btn-primary">Contactar a un Asesor</a>
            <span className="update-time">Última actualización: Hoy, 08:00 AM</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketBoard;
