import React from 'react';
import './AboutTeam.css';

const AboutTeam = () => {
  const teamMembers = [
    { name: 'Chaudhary', role: 'Team Lead' },
    { name: 'Sartrack Kintani', role: 'Developer' },
    { name: 'Kanishka Sharma', role: 'Designer' },
    { name: 'Asim Sased', role: 'Backend Developer' },
    { name: 'Maskan', role: 'Frontend Developer' },
    { name: 'Kitin Baba', role: 'Full Stack Developer' }
  ];

  return (
    <section id="about-team" className="about-team">
      <div className="container">
        <div className="section-header">
          <h2>About Team</h2>
          <p>Meet our talented team of professionals</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                {member.name.charAt(0)}
              </div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;