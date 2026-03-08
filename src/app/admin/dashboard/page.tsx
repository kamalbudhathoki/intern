'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaUserMd, FaHospital, FaCalendarAlt, FaNewspaper, FaCog, FaSignOutAlt } from 'react-icons/fa';
import styles from './page.module.css';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    doctors: 0,
    departments: 0,
    appointments: 0,
    news: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    Promise.all([
      fetch('/api/doctors').then(r => r.json()),
      fetch('/api/departments').then(r => r.json()),
      fetch('/api/appointments').then(r => r.json()),
      fetch('/api/news').then(r => r.json()),
    ]).then(([doctors, departments, appointments, news]) => {
      setStats({
        doctors: doctors.length,
        departments: departments.length,
        appointments: appointments.length,
        news: news.length,
      });
    });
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
          <h1>Dashboard</h1>
          <Link href="/" className={styles.viewSite}>View Website</Link>
        </header>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <FaUserMd className={styles.statIcon} />
            <div>
              <h3>{stats.doctors}</h3>
              <p>Total Doctors</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <FaHospital className={styles.statIcon} />
            <div>
              <h3>{stats.departments}</h3>
              <p>Departments</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <FaCalendarAlt className={styles.statIcon} />
            <div>
              <h3>{stats.appointments}</h3>
              <p>Appointments</p>
            </div>
          </div>
          <div className={styles.statCard}>
            <FaNewspaper className={styles.statIcon} />
            <div>
              <h3>{stats.news}</h3>
              <p>News Articles</p>
            </div>
          </div>
        </div>

        <div className={styles.quickActions}>
          <h2>Quick Actions</h2>
          <div className={styles.actionsGrid}>
            <Link href="/admin/doctors" className={styles.actionCard}>
              <FaUserMd />
              <span>Manage Doctors</span>
            </Link>
            <Link href="/admin/departments" className={styles.actionCard}>
              <FaHospital />
              <span>Manage Departments</span>
            </Link>
            <Link href="/admin/appointments" className={styles.actionCard}>
              <FaCalendarAlt />
              <span>View Appointments</span>
            </Link>
            <Link href="/admin/news" className={styles.actionCard}>
              <FaNewspaper />
              <span>Manage News</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
