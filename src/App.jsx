import React from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import AboutTeam from './sections/AboutTeam';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <AboutTeam />
        <Services />
        <Portfolio />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;