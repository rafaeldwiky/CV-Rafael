import React from 'react';
import styles from './Projects.module.css';

const Projects = () => {
  const projects = [
    {
      title: 'POS Website',
      description:
        'Web pembelian smartphone disertai dengan prediksi penjualan brand smartphone terlaris menggunakan framework Laravel',
      tech: ['PHP', 'Bootstrap', 'MySQL'],
      link: '#',
      image: '/pos.png', // gambar di public/pos.jpg
    },
    {
      title: 'SIRQU App',
      description: 'Aplikasi point of sale untuk manajemen penjualan dan inventaris',
      tech: ['React', 'React Native', 'Express'],
      link: '#',
      image: '/sirqu.png',
    },
    {
      title: 'Giziwise APP',
      description: 'Aplikasi untuk memantau asupan gizi harian pengguna',
      tech: ['Kotlin', 'Chart.js', 'API'],
      link: '#',
      image: '/giziwise.jpg',
    },
    {
      title: 'Portfolio Website',
      description: 'Website portfolio personal dengan desain modern',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: '#',
      image: '/porto.png',
    },
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Portfolio Proyek</h2>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.image}
                />
              </div>
              <div className={styles.projectContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.techStack}>
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.link} className={styles.projectLink}>
                  Lihat Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
