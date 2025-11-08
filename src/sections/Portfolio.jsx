import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-commerce Platform',
      category: 'Web Development',
      image: '🛒'
    },
    {
      title: 'Mobile Banking App',
      category: 'Mobile Development',
      image: '📊'
    },
    {
      title: 'AI Analytics Dashboard',
      category: 'Data Science',
      image: '📈'
    },
    {
      title: 'Art Gallery Platform',
      category: 'Art Curation',
      image: '🖼️'
    }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2>Our Portfolio</h2>
          <p>Check out some of our recent work</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="portfolio-image">
                {project.image}
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-category">{project.category}</p>
                <button className="portfolio-link">View Project →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;