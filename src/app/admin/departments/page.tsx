'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">Manage Departments</h1>
        <Button onClick={() => setShowForm(true)}>
          <FaPlus className="mr-2" /> Add Department
        </Button>
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Department' : 'Add New Department'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Department Name</Label>
              <Input
                type="text"
                placeholder="Department Name"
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
              <Label>Head Doctor</Label>
              <Input
                type="text"
                placeholder="Head Doctor"
                value={formData.headDoctor}
                onChange={(e) => setFormData({ ...formData, headDoctor: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Services (comma separated)</Label>
              <Input
                type="text"
                placeholder="Services (comma separated)"
                value={formData.services}
                onChange={(e) => setFormData({ ...formData, services: e.target.value })}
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
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Head Doctor</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept: any) => (
              <tr key={dept._id} className="hover:bg-gray-50 border-b">
                <td className="px-6 py-4 text-gray-600">{dept.name}</td>
                <td className="px-6 py-4 text-gray-600">{dept.description.substring(0, 100)}...</td>
                <td className="px-6 py-4 text-gray-600">{dept.headDoctor || 'N/A'}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Button onClick={() => handleEdit(dept)} size="sm" variant="outline">
                      <FaEdit />
                    </Button>
                    <Button onClick={() => handleDelete(dept._id)} size="sm" variant="destructive">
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
