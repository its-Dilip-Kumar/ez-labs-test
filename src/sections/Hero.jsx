import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to EZ Labs
          </h1>
          <p className="hero-subtitle">
            Innovative solutions for modern businesses. We create digital experiences that matter.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-placeholder">
            <span>Hero Visual</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;