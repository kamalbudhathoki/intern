'use client';

import { useEffect, useState } from 'react';
import { FaHospital } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';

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
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Our Departments</h1>
          <p className="text-lg">Specialized medical departments for comprehensive care</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          {departments.length === 0 ? (
            <div className="text-center py-20">
              <FaHospital size={80} className="mx-auto text-gray-300 mb-5" />
              <p className="text-gray-500 text-lg">No departments available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {departments.map((dept: any) => (
                <Card key={dept._id} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <FaHospital className="text-5xl text-secondary mx-auto mb-5" />
                    <h3 className="text-2xl font-semibold text-primary mb-4">{dept.name}</h3>
                    <p className="text-gray-600 mb-5 leading-relaxed">{dept.description}</p>
                    {dept.headDoctor && (
                      <p className="text-secondary font-medium mb-5 pt-5 border-t border-gray-100">
                        <strong>Head:</strong> {dept.headDoctor}
                      </p>
                    )}
                    {dept.services && dept.services.length > 0 && (
                      <ul className="text-left space-y-2">
                        {dept.services.map((service: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-600 pb-2 border-b border-gray-100">
                            <span className="text-secondary font-bold">•</span>
                            {service}
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
