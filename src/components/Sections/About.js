import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Tentang Saya</h2>
        <div className={styles.aboutContent}>
          <p>
            Saya adalah seorang web developer yang passionate dengan teknologi modern. 
            Memiliki pengalaman lebih dari 3 tahun dalam mengembangkan aplikasi web 
            menggunakan berbagai teknologi seperti React, Node.js, dan database modern.
          </p>
          <p>
            Saya selalu bersemangat untuk mempelajari teknologi baru dan berkontribusi 
            dalam proyek-proyek yang menantang. Kemampuan problem-solving dan kerja tim 
            yang baik menjadi kekuatan utama saya.
          </p>
          <div className={styles.personalInfo}>
            <div className={styles.infoItem}>
              <strong>Nama:</strong> Rafael Dwiky Novian Hernando
            </div>
            <div className={styles.infoItem}>
              <strong>Email:</strong> rafaeltamvan10@email.com
            </div>
            <div className={styles.infoItem}>
              <strong>Lokasi:</strong> Jember, Indonesia
            </div>
            <div className={styles.infoItem}>
              <strong>Status:</strong> Tersedia untuk proyek
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;