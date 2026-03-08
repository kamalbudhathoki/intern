'use client';

import { useEffect, useState } from 'react';
import { FaHospital } from 'react-icons/fa';
import styles from './page.module.css';

export default function Departments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    fetch('/api/departments')
      .then(res => res.json())
      .then(data => setDepartments(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Our Departments</h1>
          <p>Specialized medical departments for comprehensive care</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {departments.length === 0 ? (
            <div className={styles.emptyState}>
              <FaHospital size={80} />
              <p>No departments available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className={`grid grid2`}>
              {departments.map((dept: any) => (
                <div key={dept._id} className={`card ${styles.deptCard}`}>
                  <div className={styles.deptIcon}>
                    <FaHospital size={50} />
                  </div>
                  <h3>{dept.name}</h3>
                  <p>{dept.description}</p>
                  {dept.headDoctor && (
                    <p className={styles.headDoctor}>
                      <strong>Head:</strong> {dept.headDoctor}
                    </p>
                  )}
                  {dept.services && dept.services.length > 0 && (
                    <ul className={styles.servicesList}>
                      {dept.services.map((service: string, idx: number) => (
                        <li key={idx}>{service}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
