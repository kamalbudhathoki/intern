'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">Manage Services</h1>
        <Button onClick={() => setShowForm(true)}>
          <FaPlus className="mr-2" /> Add Service
        </Button>
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Service' : 'Add New Service'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Service Name</Label>
              <Input
                type="text"
                placeholder="Service Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Icon</Label>
              <select
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="FaHospital">Hospital</option>
                <option value="FaHeartbeat">Heartbeat</option>
                <option value="FaUserMd">Doctor</option>
                <option value="FaFlask">Laboratory</option>
                <option value="FaStethoscope">Stethoscope</option>
                <option value="FaAmbulance">Ambulance</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Features (comma separated)</Label>
              <Input
                type="text"
                placeholder="Features (comma separated)"
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="flex-1">Save</Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }} className="flex-1">
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Name</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Description</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Icon</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service: any) => (
              <tr key={service._id} className="hover:bg-gray-50 border-b">
                <td className="px-6 py-4 text-gray-600">{service.name}</td>
                <td className="px-6 py-4 text-gray-600">{service.description.substring(0, 100)}...</td>
                <td className="px-6 py-4 text-gray-600">{service.icon}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Button onClick={() => handleEdit(service)} size="sm" variant="outline">
                      <FaEdit />
                    </Button>
                    <Button onClick={() => handleDelete(service._id)} size="sm" variant="destructive">
                      <FaTrash />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
