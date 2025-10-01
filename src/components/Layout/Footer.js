import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; 2025 CV Rafael Dwiky Novian Hernando.</p>
        <div className={styles.quickLinks}>
          <a href="#hero">Beranda</a>
          <a href="#about">Tentang</a>
          <a href="#contact">Kontak</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;