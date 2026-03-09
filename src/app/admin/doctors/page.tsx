'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">Manage Doctors</h1>
        <Button onClick={() => setShowForm(true)}>
          <FaPlus className="mr-2" /> Add Doctor
        </Button>
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Specialization</Label>
                <Input
                  type="text"
                  placeholder="Specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Qualification</Label>
                <Input
                  type="text"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Experience (years)</Label>
                <Input
                  type="number"
                  placeholder="Experience (years)"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Input
                  type="text"
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                placeholder="Bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                required
                rows={4}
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
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Specialization</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Qualification</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Experience</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Email</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Phone</th>
              <th className="px-6 py-4 text-left text-primary font-semibold border-b-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor: any) => (
              <tr key={doctor._id} className="hover:bg-gray-50 border-b">
                <td className="px-6 py-4 text-gray-600">{doctor.name}</td>
                <td className="px-6 py-4 text-gray-600">{doctor.specialization}</td>
                <td className="px-6 py-4 text-gray-600">{doctor.qualification}</td>
                <td className="px-6 py-4 text-gray-600">{doctor.experience} years</td>
                <td className="px-6 py-4 text-gray-600">{doctor.email}</td>
                <td className="px-6 py-4 text-gray-600">{doctor.phone}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Button onClick={() => handleEdit(doctor)} size="sm" variant="outline">
                      <FaEdit />
                    </Button>
                    <Button onClick={() => handleDelete(doctor._id)} size="sm" variant="destructive">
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
