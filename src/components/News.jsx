import React, { useState, useEffect } from 'react';
import './News.css';

const fallbackArticles = [
  {
    id: 1,
    title: 'Avances tecnológicos en la siembra directa de precisión',
    date: '15 Febrero, 2026',
    excerpt: 'Implementamos nuevas metodologías de control inteligente en nuestras maquinarias para optimizar el rendimiento por hectárea.',
    source: 'Institucional',
    image: 'https://images.unsplash.com/photo-1592982537447-66c820f4c6aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=640&q=80',
    link: '#'
  },
  {
    id: 2,
    title: 'Girasol récord en Santa Fe: más producción y mejores precios',
    date: '26 Marzo, 2026',
    excerpt: 'El girasol volvió a posicionarse como uno de los cultivos más dinámicos del centro-norte santafesino durante la campaña actual.',
    source: 'Agro',
    image: 'https://images.unsplash.com/photo-1599824632876-068d37aaebd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=640&q=80',
    link: '#'
  },
  {
    id: 3,
    title: 'La ganadería sustentable, eje central del Grupo Forzani',
    date: '10 Marzo, 2026',
    excerpt: 'Nuevos enfoques en el manejo de pastizales permiten aumentar la captura de carbono y mejorar el bienestar animal.',
    source: 'Institucional',
    image: 'https://images.unsplash.com/photo-1570762145328-3e4010da52b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=640&q=80',
    link: '#'
  }
];

const News = () => {
  const [articles, setArticles] = useState(fallbackArticles);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.clarin.com/rss/rural/');
        const data = await response.json();
        
        if (data.status === 'ok' && data.items && data.items.length > 0) {
          const formattedArticles = data.items.slice(0, 3).map((item, index) => {
            // Extract image from description/content if no explicit thumbnail exists
            let imgUrl = item.enclosure?.link || item.thumbnail;
            if (!imgUrl) {
              const imgRegex = /<img[^>]+src="([^">]+)"/;
              const match = item.description.match(imgRegex) || (item.content && item.content.match(imgRegex));
              imgUrl = match ? match[1] : fallbackArticles[index].image;
            }

            // Clean html tags from description
            const cleanExcerpt = item.description.replace(/(<([^>]+)>)/gi, "");
            
            return {
              id: item.guid || index,
              title: item.title,
              date: new Date(item.pubDate.replace(' ', 'T')).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }),
              excerpt: cleanExcerpt.substring(0, 110) + '...',
              source: 'Clarín Rural',
              image: imgUrl,
              link: item.link
            };
          });
          
          setArticles(formattedArticles);
        }
      } catch (error) {
        console.error("Error fetching RSS News:", error);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="news-section" id="news">
      <div className="container">
        <div className="news-header-wrapper">
          <div className="news-header">
            <span className="subtitle">Actualidad Automática</span>
            <h2 className="title">Noticias del Sector</h2>
          </div>
          <a href="#" className="btn btn-outline d-none-mobile">Ver todas las noticias</a>
        </div>

        <div className="news-grid">
          {articles.map((article) => (
            <article className="news-card" key={article.id}>
              <div className="news-image-wrapper">
                <img src={article.image} alt={article.title} className="news-img" />
                <div className="news-category">{article.source}</div>
              </div>
              <div className="news-content">
                <div className="news-meta">
                  <span className="news-date">📅 {article.date}</span>
                </div>
                <h3 className="news-title">
                  <a href={article.link} target="_blank" rel="noopener noreferrer">{article.title}</a>
                </h3>
                <p className="news-excerpt">{article.excerpt}</p>
                <div className="news-footer">
                  <a href={article.link} target="_blank" rel="noopener noreferrer" className="read-more">Leer nota completa →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="news-mobile-action">
          <a href="#" className="btn btn-outline d-only-mobile">Ver todas las noticias</a>
        </div>
      </div>
    </section>
  );
};

export default News;
