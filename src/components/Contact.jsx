import React, { useState } from 'react';
import { Send, MessageSquare, Award } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <section className="section-wrapper">
      <h2 className="section-title">
        <MessageSquare className="section-icon" size={24} />
        Get In Touch & Certifications
      </h2>

      <div className="contact-grid">
        <div className="contact-info-card">
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={20} />
            Certifications & Honors
          </h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: '1.8' }}>
            <li><strong>AWS Certified Cloud Practitioner</strong> – Amazon Web Services (2023)</li>
            <li><strong>Meta Front-End Developer Professional Certificate</strong> – Coursera (2023)</li>
            <li><strong>Dean's Honor List</strong> – Recognized for Academic Excellence (2021 – 2024)</li>
            <li><strong>1st Place Winner</strong> – University Hackathon 2023</li>
          </ul>
        </div>

        <div className="contact-form-card">
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Send Me a Message</h3>
          {submitted ? (
            <div style={{ padding: '1rem', background: 'var(--accent-light)', color: 'var(--accent-primary)', borderRadius: 'var(--radius-sm)', fontWeight: '600' }}>
              Thank you! Your message has been sent successfully.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Your Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Hello Alex, I would like to discuss..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>
              <button type="submit" className="btn-icon-text btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
