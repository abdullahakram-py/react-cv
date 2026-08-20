import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function Header() {
  const personalData = {
    name: 'Abdullah Akram',
    title: 'Full Stack Web Developer & Software Engineer',
    email: 'abdullahakram@example.com',
    phone: '0300-1027535',
    location: 'Islamabad, Pakistan',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    website: 'https://alexmorgan.dev'
  };

  return (
    <header className="header-card">
      <div className="header-profile">
        <div className="avatar-circle">
          AM
        </div>
        <div className="header-details">
          <h1>{personalData.name}</h1>
          <div className="header-subtitle">{personalData.title}</div>

          <div className="header-contact-list">
            <a href={`mailto:${personalData.email}`} className="contact-item">
              <Mail size={16} />
              <span>{personalData.email}</span>
            </a>
            <a href={`tel:${personalData.phone}`} className="contact-item">
              <Phone size={16} />
              <span>{personalData.phone}</span>
            </a>
            <div className="contact-item">
              <MapPin size={16} />
              <span>{personalData.location}</span>
            </div>
            <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
              <span>github.com/alexmorgan</span>
            </a>
            <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              <span>linkedin.com/in/alexmorgan</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
