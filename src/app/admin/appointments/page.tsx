'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaTrash } from 'react-icons/fa';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await fetch('/api/appointments');
    const data = await res.json();
    setAppointments(data);
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchAppointments();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      await fetch(`/api/appointments/${id}`, { method: 'DELETE' });
      fetchAppointments();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Manage Appointments</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Patient</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Email</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Phone</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Doctor</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Date</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Time</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Status</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt: any) => (
              <tr key={apt._id} className="hover:bg-gray-50 border-b">
                <td className="px-6 py-4 text-gray-600">{apt.patientName}</td>
                <td className="px-6 py-4 text-gray-600">{apt.email}</td>
                <td className="px-6 py-4 text-gray-600">{apt.phone}</td>
                <td className="px-6 py-4 text-gray-600">{apt.doctor}</td>
                <td className="px-6 py-4 text-gray-600">{format(new Date(apt.date), 'MMM dd, yyyy')}</td>
                <td className="px-6 py-4 text-gray-600">{apt.time}</td>
                <td className="px-6 py-4">
                  <select
                    value={apt.status}
                    onChange={(e) => handleStatusUpdate(apt._id, e.target.value)}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(apt.status)}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
                <td className="px-6 py-4">
                  <Button onClick={() => handleDelete(apt._id)} size="sm" variant="destructive">
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
