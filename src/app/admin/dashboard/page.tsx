'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaUserMd, FaHospital, FaCalendarAlt, FaNewspaper, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-primary text-white py-8 flex flex-col fixed h-screen">
        <div className="flex items-center justify-center gap-2 text-2xl font-bold mb-10 px-5">
          <span className="bg-secondary w-9 h-9 flex items-center justify-center rounded-full text-lg">+</span>
          MEDDICAL
        </div>
        <nav className="flex-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-8 py-4 bg-white/10">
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
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          <Button asChild variant="outline">
            <Link href="/">View Website</Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card>
            <CardContent className="p-6 flex items-center gap-5">
              <FaUserMd className="text-5xl text-secondary" />
              <div>
                <h3 className="text-4xl font-bold text-primary">{stats.doctors}</h3>
                <p className="text-gray-600">Total Doctors</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-5">
              <FaHospital className="text-5xl text-secondary" />
              <div>
                <h3 className="text-4xl font-bold text-primary">{stats.departments}</h3>
                <p className="text-gray-600">Departments</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-5">
              <FaCalendarAlt className="text-5xl text-secondary" />
              <div>
                <h3 className="text-4xl font-bold text-primary">{stats.appointments}</h3>
                <p className="text-gray-600">Appointments</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-5">
              <FaNewspaper className="text-5xl text-secondary" />
              <div>
                <h3 className="text-4xl font-bold text-primary">{stats.news}</h3>
                <p className="text-gray-600">News Articles</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <Link href="/admin/doctors" className="flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-lg hover:bg-secondary hover:text-white transition">
                <FaUserMd className="text-4xl" />
                <span className="font-medium">Manage Doctors</span>
              </Link>
              <Link href="/admin/departments" className="flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-lg hover:bg-secondary hover:text-white transition">
                <FaHospital className="text-4xl" />
                <span className="font-medium">Manage Departments</span>
              </Link>
              <Link href="/admin/appointments" className="flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-lg hover:bg-secondary hover:text-white transition">
                <FaCalendarAlt className="text-4xl" />
                <span className="font-medium">View Appointments</span>
              </Link>
              <Link href="/admin/news" className="flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-lg hover:bg-secondary hover:text-white transition">
                <FaNewspaper className="text-4xl" />
                <span className="font-medium">Manage News</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
