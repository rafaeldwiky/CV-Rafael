import React from 'react';
import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Junior Mobile Developer',
      company: 'PT. Bangkit Indonesia',
      period: '2021',
      description: 'Mengembangkan aplikasi mobile menggunakan bahasa pemrograman Kotlin.'
    },
    {
      title: 'Backend Developer',
      company: 'CV. Codespace Indonesia',
      period: '2022',
      description: 'Membuat API untuk aplikasi SIRQU menggunakan bahasa pemrograman Express.js.'
    },
    {
      title: 'Fullstack Developer',
      company: 'Acelz Home',
      period: '2022',
      description: 'Membuat project Tugas Akhir yang berisikan Point of Sales dan sistem prediksi brand smartphone terlaris.'
    }
  ];

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Pengalaman Kerja</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineContent}>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <span className={styles.period}>{exp.period}</span>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;