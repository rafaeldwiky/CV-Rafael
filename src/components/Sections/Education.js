import React from 'react';
import styles from './Education.module.css';

const Education = () => {
  const education = [
    {
      degree: 'Ahli Madya Manajemen Informatika',
      school: 'Politeknik Negeri Jember',
      period: '2022 - 2025',
      gpa: 'IPK: 3.82/4.0'
    },
    {
      degree: 'SMA IPA',
      school: 'SMA Negeri 2 Jember',
      period: '2020 - 2022',
      gpa: 'Rata-rata: 90/100'
    }
  ];

  return (
    <section id="education" className={styles.education}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Pendidikan</h2>
        <div className={styles.educationGrid}>
          {education.map((edu, index) => (
            <div key={index} className={styles.educationCard}>
              <h3>{edu.degree}</h3>
              <h4>{edu.school}</h4>
              <span className={styles.period}>{edu.period}</span>
              <p className={styles.gpa}>{edu.gpa}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;