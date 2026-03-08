'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.contactInfo}>
            <a href="tel:+1234567890" className={styles.contactItem}>
              <FaPhone /> +1 (234) 567-890
            </a>
            <a href="mailto:info@meddical.com" className={styles.contactItem}>
              <FaEnvelope /> info@meddical.com
            </a>
          </div>
        </div>
      </div>
      
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>+</span>
            MEDDICAL
          </Link>
          
          <button 
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          
          <ul className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/doctors">Doctors</Link></li>
            <li><Link href="/departments">Departments</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li>
              <Link href="/appointment" className={styles.appointmentBtn}>
                Book Appointment
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
