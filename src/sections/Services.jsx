import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Alim Products',
      description: 'Advanced AI and machine learning solutions for your business needs.',
      icon: '🤖'
    },
    {
      title: 'Art Curation',
      description: 'Professional art curation services for digital and physical spaces.',
      icon: '🎨'
    },
    {
      title: 'Web Development',
      description: 'Modern, responsive web applications built with cutting-edge technologies.',
      icon: '💻'
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications for iOS and Android.',
      icon: '📱'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive solutions to drive your business forward</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <button className="service-link">Learn More →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;