import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MarketBoard from './components/MarketBoard';
import News from './components/News';
import Classifieds from './components/Classifieds';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <MarketBoard />
        <About />
        <Services />
        <News />
        <Classifieds />
      </main>
      <Footer />
    </div>
  );
}

export default App;
