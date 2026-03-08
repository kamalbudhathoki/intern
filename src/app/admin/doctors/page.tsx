'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import styles from '../admin.module.css';

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    qualification: '',
    experience: '',
    email: '',
    phone: '',
    bio: '',
    department: '',
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const res = await fetch('/api/doctors');
    const data = await res.json();
    setDoctors(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `/api/doctors/${editingId}` : '/api/doctors';
    const method = editingId ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, experience: Number(formData.experience) }),
    });

    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', specialization: '', qualification: '', experience: '', email: '', phone: '', bio: '', department: '' });
    fetchDoctors();
  };

  const handleEdit = (doctor: any) => {
    setFormData(doctor);
    setEditingId(doctor._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this doctor?')) {
      await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
      fetchDoctors();
    }
  };

  return (
    <AdminLayout>
      <div className={styles.pageHeader}>
        <h1>Manage Doctors</h1>
        <button onClick={() => setShowForm(true)} className={styles.addBtn}>
          <FaPlus /> Add Doctor
        </button>
      </div>

      {showForm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{editingId ? 'Edit Doctor' : 'Add New Doctor'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  required
                />
                <input
                  type="number"
                  placeholder="Experience (years)"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                />
              </div>
              <textarea
                placeholder="Bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                required
                rows={4}
              />
              <div className={styles.modalActions}>
                <button type="submit" className={styles.submitBtn}>Save</button>
                <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className={styles.cancelBtn}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Qualification</th>
              <th>Experience</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor: any) => (
              <tr key={doctor._id}>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>{doctor.qualification}</td>
                <td>{doctor.experience} years</td>
                <td>{doctor.email}</td>
                <td>{doctor.phone}</td>
                <td>
                  <button onClick={() => handleEdit(doctor)} className={styles.editBtn}>
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(doctor._id)} className={styles.deleteBtn}>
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
