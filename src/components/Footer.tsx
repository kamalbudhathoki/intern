import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.footerCol}>
            <h3 className={styles.footerTitle}>
              <span className={styles.logoIcon}>+</span>
              MEDDICAL
            </h3>
            <p className={styles.footerText}>
              Leading the way in medical excellence, providing compassionate care and innovative treatments.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            </div>
          </div>
          
          <div className={styles.footerCol}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/doctors">Doctors</Link></li>
              <li><Link href="/departments">Departments</Link></li>
              <li><Link href="/news">News</Link></li>
            </ul>
          </div>
          
          <div className={styles.footerCol}>
            <h4>Services</h4>
            <ul>
              <li><Link href="/services">Emergency Care</Link></li>
              <li><Link href="/services">Surgery</Link></li>
              <li><Link href="/services">Cardiology</Link></li>
              <li><Link href="/services">Pediatrics</Link></li>
              <li><Link href="/services">Laboratory</Link></li>
            </ul>
          </div>
          
          <div className={styles.footerCol}>
            <h4>Contact Info</h4>
            <ul className={styles.contactList}>
              <li>
                <FaMapMarkerAlt />
                <span>123 Medical Street, Health City, HC 12345</span>
              </li>
              <li>
                <FaPhone />
                <span>+1 (234) 567-890</span>
              </li>
              <li>
                <FaEnvelope />
                <span>info@meddical.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p>&copy; 2024 MEDDICAL Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
