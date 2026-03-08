'use client';

import { useEffect, useState } from 'react';
import { FaHeartbeat, FaUserMd, FaFlask, FaStethoscope, FaAmbulance, FaHospital } from 'react-icons/fa';
import styles from './page.module.css';

const defaultServices = [
  { icon: 'FaHeartbeat', name: 'Cardiology', description: 'Comprehensive heart care including diagnostics, treatment, and preventive care for all cardiac conditions.', features: ['ECG', 'Echocardiography', 'Cardiac Surgery', 'Heart Disease Prevention'] },
  { icon: 'FaUserMd', name: 'Pediatrics', description: 'Specialized medical care for infants, children, and adolescents with experienced pediatricians.', features: ['Child Health Checkups', 'Vaccinations', 'Growth Monitoring', 'Pediatric Emergency'] },
  { icon: 'FaFlask', name: 'Laboratory', description: 'State-of-the-art diagnostic laboratory services with accurate and timely results.', features: ['Blood Tests', 'Pathology', 'Microbiology', 'Radiology'] },
  { icon: 'FaStethoscope', name: 'General Medicine', description: 'Comprehensive healthcare services for adults including diagnosis and treatment of various conditions.', features: ['Health Checkups', 'Disease Management', 'Preventive Care', 'Chronic Disease Care'] },
  { icon: 'FaAmbulance', name: 'Emergency Care', description: '24/7 emergency medical services with rapid response and expert trauma care.', features: ['24/7 Availability', 'Trauma Care', 'Critical Care', 'Ambulance Service'] },
  { icon: 'FaHospital', name: 'Surgery', description: 'Advanced surgical procedures performed by experienced surgeons with modern equipment.', features: ['General Surgery', 'Laparoscopic Surgery', 'Orthopedic Surgery', 'Post-operative Care'] },
];

const iconMap: any = {
  FaHeartbeat: <FaHeartbeat />,
  FaUserMd: <FaUserMd />,
  FaFlask: <FaFlask />,
  FaStethoscope: <FaStethoscope />,
  FaAmbulance: <FaAmbulance />,
  FaHospital: <FaHospital />,
};

export default function Services() {
  const [services, setServices] = useState(defaultServices);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setServices(data);
        }
      })
      .catch(() => setServices(defaultServices));
  }, []);

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive healthcare services for all your medical needs</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={`grid grid2`}>
            {services.map((service: any, index: number) => (
              <div key={index} className={`card ${styles.serviceCard}`}>
                <div className={styles.serviceIcon}>
                  {iconMap[service.icon] || <FaHospital />}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                {service.features && service.features.length > 0 && (
                  <ul className={styles.featureList}>
                    {service.features.map((feature: string, idx: number) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
