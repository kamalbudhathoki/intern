'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaUserMd, FaHospital, FaCalendarAlt, FaNewspaper, FaCog, FaSignOutAlt } from 'react-icons/fa';
import styles from './AdminLayout.module.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/admin/login');
  };

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>+</span>
          MEDDICAL
        </div>
        <nav className={styles.nav}>
          <Link href="/admin/dashboard" className={styles.navItem}>
            <FaCog /> Dashboard
          </Link>
          <Link href="/admin/doctors" className={styles.navItem}>
            <FaUserMd /> Doctors
          </Link>
          <Link href="/admin/departments" className={styles.navItem}>
            <FaHospital /> Departments
          </Link>
          <Link href="/admin/appointments" className={styles.navItem}>
            <FaCalendarAlt /> Appointments
          </Link>
          <Link href="/admin/news" className={styles.navItem}>
            <FaNewspaper /> News
          </Link>
          <Link href="/admin/services" className={styles.navItem}>
            <FaCog /> Services
          </Link>
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <Link href="/" className={styles.viewSite}>View Website</Link>
        </header>
        {children}
      </main>
    </div>
  );
}
