import React from 'react';
import { Code, Server, Wrench, Users } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code size={18} />,
      skills: [
        { name: 'React.js / Next.js', level: 90 },
        { name: 'JavaScript (ES6+) / HTML5 / CSS3', level: 95 },
        { name: 'Redux / Context API', level: 85 }
      ]
    },
    {
      title: 'Backend & Databases',
      icon: <Server size={18} />,
      skills: [
        { name: 'Node.js & Express', level: 85 },
        { name: 'RESTful APIs & GraphQL', level: 80 },
        { name: 'MongoDB / PostgreSQL', level: 75 }
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: <Wrench size={18} />,
      skills: [
        { name: 'Git & GitHub Workflow', level: 90 },
        { name: 'Vite & Webpack', level: 85 },
        { name: 'Docker Fundamentals', level: 70 }
      ]
    },
    {
      title: 'Soft Skills',
      icon: <Users size={18} />,
      skills: [
        { name: 'Problem Solving & Logic', level: 95 },
        { name: 'Teamwork & Collaboration', level: 90 },
        { name: 'Time Management', level: 88 }
      ]
    }
  ];

  return (
    <section className="section-wrapper">
      <h2 className="section-title">
        <Code className="section-icon" size={24} />
        Technical & Professional Skills
      </h2>
      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-category-card">
            <h3 className="skill-category-title">
              {cat.icon}
              {cat.title}
            </h3>
            <div className="skill-items">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-bar-wrapper">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
