import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const educationData = [
    {
      id: 1,
      degree: 'B.S. in Software Enginnering',
      institution: 'University of Enginnering & Technology,Taxila',
      year: '2022 – 2026',
      grade: '3.88 / 4.00 (Distinction)',
      major: 'Software Engineering & Web Technologies'
    },
    {
      id: 2,
      degree: 'Higher Secondary School Certificate (HSSC)',
      institution: 'Punjab group of colloges',
      year: '2020 – 2022',
      grade: 'A+ Grade (93%)',
      major: 'Pre-Engineering / Mathematics'
    },
    {
      id: 3,
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Army Public School,Mailsi Cantt',
      year: '2016 – 2020',
      grade: 'A+ Grade (95%)',
      major: 'Science'
    }
  ];

  return (
    <section className="section-wrapper">
      <h2 className="section-title">
        <GraduationCap className="section-icon" size={24} />
        Education
      </h2>
      <div className="table-container">
        <table className="education-table">
          <thead>
            <tr>
              <th>Degree / Certificate</th>
              <th>Institution</th>
              <th>Year</th>
              <th>Grade / CGPA</th>
              <th>Major</th>
            </tr>
          </thead>
          <tbody>
            {educationData.map((edu) => (
              <tr key={edu.id}>
                <td className="degree-title">{edu.degree}</td>
                <td>{edu.institution}</td>
                <td>{edu.year}</td>
                <td>
                  <span className="badge-grade">{edu.grade}</span>
                </td>
                <td>{edu.major}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
