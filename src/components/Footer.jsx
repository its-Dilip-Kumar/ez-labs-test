import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>EZ Labs</h3>
            <p>Creating innovative digital solutions for modern businesses.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <a href="#services">Alim Products</a>
            <a href="#services">Art Curation</a>
            <a href="#services">Web Development</a>
            <a href="#services">Mobile Apps</a>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 contact@ezlabs.com</p>
            <p>📞 +1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 EZ Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;