'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import styles from '../admin.module.css';

export default function AdminDepartments() {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    headDoctor: '',
    services: '',
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    const res = await fetch('/api/departments');
    const data = await res.json();
    setDepartments(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `/api/departments/${editingId}` : '/api/departments';
    const method = editingId ? 'PUT' : 'POST';

    const payload = {
      ...formData,
      services: formData.services.split(',').map(s => s.trim()).filter(s => s),
    };

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', description: '', headDoctor: '', services: '' });
    fetchDepartments();
  };

  const handleEdit = (dept: any) => {
    setFormData({
      ...dept,
      services: dept.services?.join(', ') || '',
    });
    setEditingId(dept._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      await fetch(`/api/departments/${id}`, { method: 'DELETE' });
      fetchDepartments();
    }
  };

  return (
    <AdminLayout>
      <div className={styles.pageHeader}>
        <h1>Manage Departments</h1>
        <button onClick={() => setShowForm(true)} className={styles.addBtn}>
          <FaPlus /> Add Department
        </button>
      </div>

      {showForm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{editingId ? 'Edit Department' : 'Add New Department'}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Department Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={4}
              />
              <input
                type="text"
                placeholder="Head Doctor"
                value={formData.headDoctor}
                onChange={(e) => setFormData({ ...formData, headDoctor: e.target.value })}
              />
              <input
                type="text"
                placeholder="Services (comma separated)"
                value={formData.services}
                onChange={(e) => setFormData({ ...formData, services: e.target.value })}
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
              <th>Description</th>
              <th>Head Doctor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept: any) => (
              <tr key={dept._id}>
                <td>{dept.name}</td>
                <td>{dept.description.substring(0, 100)}...</td>
                <td>{dept.headDoctor || 'N/A'}</td>
                <td>
                  <button onClick={() => handleEdit(dept)} className={styles.editBtn}>
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(dept._id)} className={styles.deleteBtn}>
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
