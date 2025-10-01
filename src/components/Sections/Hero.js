import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.profileImage}>
            {/* <div className={styles.imagePlaceholder}>Foto</div> */}
            <img
              src="/profile.jpg"
              alt="Foto Profil"
              className={styles.image}
            />
          </div>
          <h1>Rafael Dwiky Novian Hernando</h1>
          <h2>Backend & Web Developer</h2>
          <p>
            Saya seorang pengembang web yang berpengalaman dengan keahlian dalam
            React, JavaScript, dan Backend.
          </p>
          {/* <button className={styles.ctaButton}>Lihat Portfolio</button> */}
          <button
            className={styles.ctaButton}
            onClick={() =>
              document
                .getElementById("projects")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Lihat Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
