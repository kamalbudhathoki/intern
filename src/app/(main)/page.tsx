import Link from 'next/link';
import { FaAmbulance, FaUserMd, FaHospital, FaFlask, FaHeartbeat, FaStethoscope } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-32 text-center">
        <div className="container mx-auto px-5">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-5">Caring for Life</h1>
            <p className="text-xl mb-10">Leading the way in medical excellence, providing compassionate care and innovative treatments</p>
            <div className="flex gap-5 justify-center flex-wrap">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
                <Link href="/appointment">Book Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-primary">
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-12 z-10 pb-20">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-10 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <FaAmbulance className="text-5xl text-secondary mx-auto mb-5" />
                <h3 className="text-xl font-semibold text-primary mb-4">Emergency Care</h3>
                <p className="text-gray-600">24/7 emergency services with expert medical staff</p>
              </CardContent>
            </Card>
            <Card className="text-center p-10 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <FaUserMd className="text-5xl text-secondary mx-auto mb-5" />
                <h3 className="text-xl font-semibold text-primary mb-4">Expert Doctors</h3>
                <p className="text-gray-600">Highly qualified and experienced medical professionals</p>
              </CardContent>
            </Card>
            <Card className="text-center p-10 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <FaHospital className="text-5xl text-secondary mx-auto mb-5" />
                <h3 className="text-xl font-semibold text-primary mb-4">Modern Facilities</h3>
                <p className="text-gray-600">State-of-the-art equipment and comfortable environment</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Comprehensive healthcare services for all your medical needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <FaHeartbeat />, title: 'Cardiology', desc: 'Expert heart care and treatment' },
              { icon: <FaUserMd />, title: 'Pediatrics', desc: 'Specialized care for children' },
              { icon: <FaFlask />, title: 'Laboratory', desc: 'Advanced diagnostic services' },
              { icon: <FaStethoscope />, title: 'General Medicine', desc: 'Comprehensive health checkups' },
              { icon: <FaAmbulance />, title: 'Emergency', desc: '24/7 emergency services' },
              { icon: <FaHospital />, title: 'Surgery', desc: 'Advanced surgical procedures' },
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="text-4xl text-secondary mb-5">{service.icon}</div>
                  <h3 className="text-xl font-semibold text-primary mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.desc}</p>
                  <Link href="/services" className="text-secondary font-medium hover:underline">Learn More →</Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-xl h-96 flex items-center justify-center text-white">
              <FaHospital size={100} />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-5">Welcome to MEDDICAL</h2>
              <p className="text-gray-600 mb-5 leading-relaxed">
                We are committed to providing the highest quality healthcare services to our community. 
                With state-of-the-art facilities and a team of experienced medical professionals, 
                we ensure that every patient receives personalized care and attention.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our hospital has been serving the community for over 20 years, continuously improving 
                our services and expanding our capabilities to meet the evolving healthcare needs.
              </p>
              <Button asChild>
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '1000+', label: 'Happy Patients' },
              { number: '50+', label: 'Expert Doctors' },
              { number: '20+', label: 'Years Experience' },
              { number: '15+', label: 'Departments' },
            ].map((stat, index) => (
              <div key={index} className="p-8">
                <h3 className="text-5xl font-bold text-secondary mb-3">{stat.number}</h3>
                <p className="text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Book an Appointment</h2>
            <p className="text-gray-600 text-lg">Schedule your visit with our expert doctors</p>
          </div>
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary to-secondary text-white">
            <CardContent className="p-16 text-center">
              <p className="text-xl mb-8">Need medical attention? Book an appointment with our specialists today.</p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
                <Link href="/appointment">Book Now</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
