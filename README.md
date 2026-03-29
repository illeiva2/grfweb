# GRF Web - Grupo Forzani

Este es el repositorio oficial para la landing page renovada del **Grupo Comercial Roberto Forzani**.

El proyecto está diseñado bajo una arquitectura moderna utilizando las siguientes tecnologías:
- **React.js + Vite** para el desarrollo rápido del frontend con un rendimiento espectacular.
- **Vanilla CSS** para animaciones, estilos premium y grillas fluidas (CSS Grid/Flexbox).
- **Sanity CMS (Headless)** como gestor de contenido para facilitar las modificaciones dinámicas por parte del equipo de marketing.

## 🚀 Inicio Rápido

El ecosistema cuenta con dos entornos de ejecución locales que corren en simultáneo: la **Página Web** y el **Panel de Marketing (CMS)**.

### 1. Correr la Web Frontend
Entra a la carpeta del proyecto principal (`modern-app`) y ejecuta:
```bash
npm install
npm run dev
```
La página abrirá en \`http://localhost:5173\`.

### 2. Correr el Panel CMS (Sanity)
Para abrir el "cerebro" detrás de la página y agregar noticias o galerías de fotos, abre otra terminal, entra a la carpeta del cms (`grupoforzani`) y ejecuta:
```bash
cd grupoforzani
npm install
npm run dev
```
El panel abrirá en \`http://localhost:3333\`.

---

## 🏗 Arquitectura y Estructura Actual

### Sección "La Empresa" (Galerías Dinámicas)
Esta sección se conecta a la Base de Datos en la nube de **Sanity**.
Al agregar una "Galería de Actividades" en el panel (`localhost:3333`) y subir fotos, estas se sincronizarán directamente con el componente `About.jsx`, generando un slider estructurado animado. Si la base de datos está vacía por alguna razón, React cargará fotos de Unsplash por defecto como salvavidas.

### Sección "Noticias del Sector"
Contiene un **Robot Automatizado**. En el componente `News.jsx`, un efecto de React se comunica asíncronamente con el Feed RSS de *Clarín Rural* (vía la API `rss2json`), y procesa y renderiza las novedades agrícolas más importantes del día en tiempo real.

### Sección "Unidades de Negocio"
La antigua grilla de cuatro fue expandida y dotada de CSS `auto-fit` y `auto-fill` para hospedar con gracia las 7 firmas del Grupo (Don Leandro, Molino Forzani, CREATEX, etc.). Tienen animaciones flotantes (hover state).

### Responsive Design
La web ha sido trabajada utilizando directrices "Mobile First" relativas. Destaca la inclusión reciente de un **Nav-Menu lateral hamburguesa** (`Header.jsx` + `Header.css`) que sustituye los inline-links al visualizarlos desde teléfonos para mantener la jerarquía de las fuentes.
