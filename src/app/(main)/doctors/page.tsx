'use client';

import { useEffect, useState } from 'react';
import { FaUserMd, FaEnvelope, FaPhone } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';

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
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Our Doctors</h1>
          <p className="text-lg">Meet our team of experienced medical professionals</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          {doctors.length === 0 ? (
            <div className="text-center py-20">
              <FaUserMd size={80} className="mx-auto text-gray-300 mb-5" />
              <p className="text-gray-500 text-lg">No doctors available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor: any) => (
                <Card key={doctor._id} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-8 text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-5 flex items-center justify-center text-white">
                      <FaUserMd size={60} />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-2">{doctor.name}</h3>
                    <p className="text-secondary font-semibold mb-2">{doctor.specialization}</p>
                    <p className="text-gray-600 text-sm mb-2">{doctor.qualification}</p>
                    <p className="text-gray-600 text-sm mb-5">{doctor.experience} years experience</p>
                    <div className="pt-5 border-t border-gray-100 space-y-3">
                      <a href={`mailto:${doctor.email}`} className="flex items-center justify-center gap-2 text-gray-600 hover:text-secondary transition text-sm">
                        <FaEnvelope /> {doctor.email}
                      </a>
                      <a href={`tel:${doctor.phone}`} className="flex items-center justify-center gap-2 text-gray-600 hover:text-secondary transition text-sm">
                        <FaPhone /> {doctor.phone}
                      </a>
                    </div>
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
