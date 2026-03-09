'use client';

import { useEffect, useState } from 'react';
import { FaHeartbeat, FaUserMd, FaFlask, FaStethoscope, FaAmbulance, FaHospital } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';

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
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg">Comprehensive healthcare services for all your medical needs</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service: any, index: number) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl text-secondary mb-6 flex justify-center">
                    {iconMap[service.icon] || <FaHospital />}
                  </div>
                  <h3 className="text-2xl font-semibold text-primary mb-4">{service.name}</h3>
                  <p className="text-gray-600 mb-5 leading-relaxed">{service.description}</p>
                  {service.features && service.features.length > 0 && (
                    <ul className="text-left space-y-2">
                      {service.features.map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600 pb-2 border-b border-gray-100">
                          <span className="text-secondary font-bold">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
