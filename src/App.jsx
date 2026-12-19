import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PortfolioProvider } from './context/PortfolioContext';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <Router>
        {/* Noise Texture Overlay */}
        <div 
          className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.04]" 
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}
        ></div>

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </PortfolioProvider>
  );
}

export default App;
