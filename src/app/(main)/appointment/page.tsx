'use client';

import { useState, useEffect } from 'react';
import { FaCalendar, FaUser, FaEnvelope, FaPhone, FaUserMd, FaHospital } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Appointment() {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    doctor: '',
    department: '',
    date: '',
    time: '',
    message: '',
  });
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/doctors').then(res => res.json()).then(setDoctors);
    fetch('/api/departments').then(res => res.json()).then(setDepartments);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({
          patientName: '',
          email: '',
          phone: '',
          doctor: '',
          department: '',
          date: '',
          time: '',
          message: '',
        });
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Book an Appointment</h1>
          <p className="text-lg">Schedule your visit with our expert doctors</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  {success && (
                    <div className="bg-green-500 text-white p-4 rounded-lg mb-6 text-center">
                      Appointment booked successfully! We will contact you soon.
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaUser /> Patient Name
                        </Label>
                        <Input
                          type="text"
                          name="patientName"
                          value={formData.patientName}
                          onChange={handleChange}
                          required
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaEnvelope /> Email
                        </Label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your.email@example.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaPhone /> Phone
                        </Label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+1 (234) 567-890"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaHospital /> Department
                        </Label>
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          required
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select Department</option>
                          {departments.map((dept: any) => (
                            <option key={dept._id} value={dept.name}>{dept.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaUserMd /> Doctor
                        </Label>
                        <select
                          name="doctor"
                          value={formData.doctor}
                          onChange={handleChange}
                          required
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select Doctor</option>
                          {doctors.map((doc: any) => (
                            <option key={doc._id} value={doc.name}>{doc.name} - {doc.specialization}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <FaCalendar /> Date
                        </Label>
                        <Input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label className="flex items-center gap-2">
                          <FaCalendar /> Time
                        </Label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select Time</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                          <option value="16:00">04:00 PM</option>
                          <option value="17:00">05:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Message (Optional)</Label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Any additional information..."
                      />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                      {loading ? 'Booking...' : 'Book Appointment'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-gray-50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-5">Appointment Information</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-gray-600 pb-3 border-b border-gray-200">
                      <span className="text-secondary font-bold">✓</span>
                      <span>Please arrive 15 minutes before your scheduled time</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600 pb-3 border-b border-gray-200">
                      <span className="text-secondary font-bold">✓</span>
                      <span>Bring your ID and insurance card</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600 pb-3 border-b border-gray-200">
                      <span className="text-secondary font-bold">✓</span>
                      <span>Bring any previous medical records</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600 pb-3 border-b border-gray-200">
                      <span className="text-secondary font-bold">✓</span>
                      <span>You will receive a confirmation email</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-600">
                      <span className="text-secondary font-bold">✓</span>
                      <span>For emergencies, call +1 (234) 567-890</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
