'use client';

import { useState, useEffect } from 'react';
import { FaCalendar, FaUser, FaEnvelope, FaPhone, FaUserMd, FaHospital } from 'react-icons/fa';
import styles from './page.module.css';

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
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Book an Appointment</h1>
          <p>Schedule your visit with our expert doctors</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.appointmentContainer}>
            <form onSubmit={handleSubmit} className={styles.appointmentForm}>
              {success && (
                <div className={styles.successMessage}>
                  Appointment booked successfully! We will contact you soon.
                </div>
              )}

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label><FaUser /> Patient Name</label>
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label><FaEnvelope /> Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label><FaPhone /> Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 (234) 567-890"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label><FaHospital /> Department</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept: any) => (
                      <option key={dept._id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label><FaUserMd /> Doctor</label>
                  <select
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map((doc: any) => (
                      <option key={doc._id} value={doc.name}>{doc.name} - {doc.specialization}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label><FaCalendar /> Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label><FaCalendar /> Time</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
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

              <div className={styles.formGroup}>
                <label>Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Any additional information..."
                />
              </div>

              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>

            <div className={styles.infoBox}>
              <h3>Appointment Information</h3>
              <ul>
                <li>Please arrive 15 minutes before your scheduled time</li>
                <li>Bring your ID and insurance card</li>
                <li>Bring any previous medical records</li>
                <li>You will receive a confirmation email</li>
                <li>For emergencies, call +1 (234) 567-890</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
