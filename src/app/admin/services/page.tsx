'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import styles from '../admin.module.css';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'FaHospital',
    features: '',
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await fetch('/api/services');
    const data = await res.json();
    setServices(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId ? `/api/services/${editingId}` : '/api/services';
    const method = editingId ? 'PUT' : 'POST';

    const payload = {
      ...formData,
      features: formData.features.split(',').map(s => s.trim()).filter(s => s),
    };

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', description: '', icon: 'FaHospital', features: '' });
    fetchServices();
  };

  const handleEdit = (service: any) => {
    setFormData({
      ...service,
      features: service.features?.join(', ') || '',
    });
    setEditingId(service._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      await fetch(`/api/services/${id}`, { method: 'DELETE' });
      fetchServices();
    }
  };

  return (
    <AdminLayout>
      <div className={styles.pageHeader}>
        <h1>Manage Services</h1>
        <button onClick={() => setShowForm(true)} className={styles.addBtn}>
          <FaPlus /> Add Service
        </button>
      </div>

      {showForm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{editingId ? 'Edit Service' : 'Add New Service'}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Service Name"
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
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              >
                <option value="FaHospital">Hospital</option>
                <option value="FaHeartbeat">Heartbeat</option>
                <option value="FaUserMd">Doctor</option>
                <option value="FaFlask">Laboratory</option>
                <option value="FaStethoscope">Stethoscope</option>
                <option value="FaAmbulance">Ambulance</option>
              </select>
              <input
                type="text"
                placeholder="Features (comma separated)"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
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
              <th>Icon</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service: any) => (
              <tr key={service._id}>
                <td>{service.name}</td>
                <td>{service.description.substring(0, 100)}...</td>
                <td>{service.icon}</td>
                <td>
                  <button onClick={() => handleEdit(service)} className={styles.editBtn}>
                    <FaEdit />
                  </button>
                  <button onClick={() => handleDelete(service._id)} className={styles.deleteBtn}>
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
