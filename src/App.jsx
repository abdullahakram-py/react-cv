import React, { useState } from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { Sun, Moon, Printer, Target, FileText } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handlePrint = () => {
    window.print();
  };

  // Career Objective definition in App.jsx
  const careerObjective = `Enthusiastic and results-driven Full Stack Web Developer seeking an entry-level position to apply my expertise in React.js, JavaScript, and modern web development methodologies. Aiming to contribute to innovative software solutions while expanding my technical skills in a collaborative engineering environment.`;

  return (
    <div className="app-container" data-theme={theme}>
      {/* Top Action & Theme Bar */}
      <div className="controls-bar">
        <div className="controls-brand">
          <FileText size={20} />
          <span>React Interactive CV</span>
        </div>
        <div className="controls-actions">
          <button className="btn-icon-text" onClick={toggleTheme} title="Toggle Dark/Light Mode">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button className="btn-icon-text btn-primary" onClick={handlePrint} title="Print or Save as PDF">
            <Printer size={16} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Main CV Paper Container */}
      <div className="cv-paper">
        {/* 1. Header Component */}
        <Header />

        {/* 2. Career Objective (Rendered here in App.jsx before sub-components) */}
        <div className="objective-box">
          <h2>
            <Target size={20} />
            Career Objective
          </h2>
          <p>{careerObjective}</p>
        </div>

        {/* 3. Education Component (Contains HTML Table) */}
        <Education />

        {/* 4. Experience Component */}
        <Experience />

        {/* 5. Skills Component */}
        <Skills />

        {/* 6. Projects Component */}
        <Projects />

        {/* 7. Contact & Certifications Component */}
        <Contact />
      </div>
    </div>
  );
}

export default App;
