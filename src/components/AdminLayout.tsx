'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaUserMd, FaHospital, FaCalendarAlt, FaNewspaper, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { Button } from './ui/button';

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
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-primary text-white py-8 flex flex-col fixed h-screen">
        <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-10 px-5">
          <span className="bg-secondary w-9 h-9 flex items-center justify-center rounded-full text-lg">+</span>
          MEDDICAL
        </div>
        <nav className="flex-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaCog /> Dashboard
          </Link>
          <Link href="/admin/doctors" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaUserMd /> Doctors
          </Link>
          <Link href="/admin/departments" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaHospital /> Departments
          </Link>
          <Link href="/admin/appointments" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaCalendarAlt /> Appointments
          </Link>
          <Link href="/admin/news" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaNewspaper /> News
          </Link>
          <Link href="/admin/services" className="flex items-center gap-3 px-8 py-4 hover:bg-white/10 transition">
            <FaCog /> Services
          </Link>
        </nav>
        <button onClick={handleLogout} className="flex items-center justify-center gap-3 mx-5 py-4 bg-white/10 rounded-lg hover:bg-white/20 transition">
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-end mb-8">
          <Button asChild variant="outline">
            <Link href="/">View Website</Link>
          </Button>
        </header>
        {children}
      </main>
    </div>
  );
}
