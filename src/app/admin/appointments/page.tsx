'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { format } from 'date-fns';
import styles from '../admin.module.css';

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState('');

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

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'pending': return styles.statusPending;
      case 'confirmed': return styles.statusConfirmed;
      case 'cancelled': return styles.statusCancelled;
      case 'completed': return styles.statusCompleted;
      default: return '';
    }
  };

  return (
    <AdminLayout>
      <div className={styles.pageHeader}>
        <h1>Manage Appointments</h1>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt: any) => (
              <tr key={apt._id}>
                <td>{apt.patientName}</td>
                <td>{apt.email}</td>
                <td>{apt.phone}</td>
                <td>{apt.doctor}</td>
                <td>{format(new Date(apt.date), 'MMM dd, yyyy')}</td>
                <td>{apt.time}</td>
                <td>
                  <select
                    value={apt.status}
                    onChange={(e) => handleStatusUpdate(apt._id, e.target.value)}
                    className={`${styles.statusBadge} ${getStatusClass(apt.status)}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => handleDelete(apt._id)} className={styles.deleteBtn}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
