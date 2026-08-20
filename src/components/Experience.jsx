import React from 'react';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: 'Full Stack Developer Intern',
      company: 'TechSphere Solutions',
      location: 'San Francisco, CA',
      duration: 'Jun 2023 – Present',
      bullets: [
        'Developed and maintained React.js web applications serving over 50,000 active monthly users.',
        'Optimized REST APIs and MongoDB database queries, improving API response times by 35%.',
        'Collaborated with UI/UX design team to build accessible, responsive components.'
      ]
    },
    {
      id: 2,
      role: 'Frontend Development Lead',
      company: 'University Web Development Club',
      location: 'Campus Tech Hub',
      duration: 'Sep 2022 – May 2023',
      bullets: [
        'Led a team of 6 student developers in building the official annual university hackathon portal.',
        'Mentored junior students on React fundamentals, JavaScript ES6+, and version control with Git.',
        'Integrated Firebase authentication and real-time database state management.'
      ]
    }
  ];

  return (
    <section className="section-wrapper">
      <h2 className="section-title">
        <Briefcase className="section-icon" size={24} />
        Work & Internship Experience
      </h2>
      <div className="experience-list">
        {experiences.map((exp) => (
          <div key={exp.id} className="experience-card">
            <div className="exp-header">
              <div>
                <h3 className="exp-role">{exp.role}</h3>
                <div className="exp-company">{exp.company} • {exp.location}</div>
              </div>
              <span className="exp-duration">{exp.duration}</span>
            </div>
            <ul className="exp-bullets">
              {exp.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
