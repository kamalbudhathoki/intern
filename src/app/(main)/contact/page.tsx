import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import styles from './page.module.css';

export default function Contact() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for any inquiries</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <h2>Get In Touch</h2>
              <p>We're here to help and answer any question you might have. We look forward to hearing from you.</p>
              
              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <FaPhone className={styles.infoIcon} />
                  <h3>Phone</h3>
                  <p>+1 (234) 567-890</p>
                  <p>+1 (234) 567-891</p>
                </div>

                <div className={styles.infoCard}>
                  <FaEnvelope className={styles.infoIcon} />
                  <h3>Email</h3>
                  <p>info@meddical.com</p>
                  <p>support@meddical.com</p>
                </div>

                <div className={styles.infoCard}>
                  <FaMapMarkerAlt className={styles.infoIcon} />
                  <h3>Address</h3>
                  <p>123 Medical Street</p>
                  <p>Health City, HC 12345</p>
                </div>

                <div className={styles.infoCard}>
                  <FaClock className={styles.infoIcon} />
                  <h3>Working Hours</h3>
                  <p>Mon - Fri: 8:00 AM - 8:00 PM</p>
                  <p>Sat - Sun: 9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>

            <div className={styles.contactForm}>
              <h2>Send Us a Message</h2>
              <form>
                <div className={styles.formGroup}>
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className={styles.formGroup}>
                  <input type="text" placeholder="Subject" required />
                </div>
                <div className={styles.formGroup}>
                  <textarea rows={6} placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapPlaceholder}>
          <FaMapMarkerAlt size={60} />
          <p>Map Location</p>
        </div>
      </section>
    </>
  );
}
