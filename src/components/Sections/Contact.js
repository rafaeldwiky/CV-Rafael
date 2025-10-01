import React, { useState } from "react";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Pesan telah dikirim! Terima kasih.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Hubungi Saya</h2>
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <h3>Informasi Kontak</h3>
            <div className={styles.contactItem}>
              <strong>Email:</strong> rafaeltamvan10@email.com
            </div>
            <div className={styles.contactItem}>
              <strong>Telepon:</strong> +62 851 5744 4235
            </div>
            <div className={styles.contactItem}>
              <strong>Lokasi:</strong> Jember, Indonesia
            </div>
            <div className={styles.socialLinks}>
              <h4>Media Sosial</h4>
              <a
                href="https://www.linkedin.com/in/rafael-dwiky-01a70424a/"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/rafaeldwiky"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.tiktok.com/@rafaeldwiky_"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Tiktok
              </a>
            </div>
          </div>

          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <h3>Kirim Pesan</h3>
            <input
              type="text"
              name="name"
              placeholder="Nama Lengkap"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Pesan Anda"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className={styles.submitButton}>
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
