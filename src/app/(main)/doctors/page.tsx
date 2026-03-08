'use client';

import { useEffect, useState } from 'react';
import { FaUserMd, FaEnvelope, FaPhone } from 'react-icons/fa';
import styles from './page.module.css';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => setDoctors(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Our Doctors</h1>
          <p>Meet our team of experienced medical professionals</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {doctors.length === 0 ? (
            <div className={styles.emptyState}>
              <FaUserMd size={80} />
              <p>No doctors available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className={`grid grid3`}>
              {doctors.map((doctor: any) => (
                <div key={doctor._id} className={`card ${styles.doctorCard}`}>
                  <div className={styles.doctorImage}>
                    <FaUserMd size={60} />
                  </div>
                  <h3>{doctor.name}</h3>
                  <p className={styles.specialization}>{doctor.specialization}</p>
                  <p className={styles.qualification}>{doctor.qualification}</p>
                  <p className={styles.experience}>{doctor.experience} years experience</p>
                  <div className={styles.contactInfo}>
                    <a href={`mailto:${doctor.email}`}>
                      <FaEnvelope /> {doctor.email}
                    </a>
                    <a href={`tel:${doctor.phone}`}>
                      <FaPhone /> {doctor.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
