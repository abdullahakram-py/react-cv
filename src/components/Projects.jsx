import React from 'react';
import { FolderGit2, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'TaskFlow - Agile Project Dashboard',
      description: 'A full-stack project management tool with Kanban boards, real-time activity updates, and role-based permissions.',
      tags: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      link: 'https://github.com'
    },
    {
      id: 2,
      title: 'EcoStore - E-Commerce Platform',
      description: 'Responsive e-commerce web application featuring product filtering, cart management, and Stripe payment sandbox integration.',
      tags: ['React', 'Redux Toolkit', 'CSS3', 'Stripe API'],
      link: 'https://github.com'
    },
    {
      id: 3,
      title: 'DevMetrics - GitHub Analytics Tool',
      description: 'Interactive analytics dashboard visualizing developer repository metrics, commit velocity, and language breakdown.',
      tags: ['React', 'Chart.js', 'GitHub API', 'Vite'],
      link: 'https://github.com'
    }
  ];

  return (
    <section className="section-wrapper">
      <h2 className="section-title">
        <FolderGit2 className="section-icon" size={24} />
        Featured Projects
      </h2>
      <div className="projects-grid">
        {projects.map((proj) => (
          <div key={proj.id} className="project-card">
            <div>
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.description}</p>
            </div>
            <div>
              <div className="project-tags">
                {proj.tags.map((tag, idx) => (
                  <span key={idx} className="tag-badge">{tag}</span>
                ))}
              </div>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon-text"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>View Source</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
