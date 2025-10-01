import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>CV Rafael Dwiky</div>
        <ul className={styles.navList}>
          <li><button onClick={() => scrollToSection('hero')}>Beranda</button></li>
          <li><button onClick={() => scrollToSection('about')}>Tentang</button></li>
          <li><button onClick={() => scrollToSection('skills')}>Keahlian</button></li>
          <li><button onClick={() => scrollToSection('experience')}>Pengalaman</button></li>
          <li><button onClick={() => scrollToSection('education')}>Pendidikan</button></li>
          <li><button onClick={() => scrollToSection('projects')}>Proyek</button></li>
          <li><button onClick={() => scrollToSection('contact')}>Kontak</button></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;