import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg">Get in touch with us for any inquiries</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-5">Get In Touch</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We're here to help and answer any question you might have. We look forward to hearing from you.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Card className="bg-gray-50">
                  <CardContent className="p-6 text-center">
                    <FaPhone className="text-4xl text-secondary mx-auto mb-4" />
                    <h3 className="font-semibold text-primary mb-2">Phone</h3>
                    <p className="text-gray-600 text-sm">+1 (234) 567-890</p>
                    <p className="text-gray-600 text-sm">+1 (234) 567-891</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50">
                  <CardContent className="p-6 text-center">
                    <FaEnvelope className="text-4xl text-secondary mx-auto mb-4" />
                    <h3 className="font-semibold text-primary mb-2">Email</h3>
                    <p className="text-gray-600 text-sm">info@meddical.com</p>
                    <p className="text-gray-600 text-sm">support@meddical.com</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50">
                  <CardContent className="p-6 text-center">
                    <FaMapMarkerAlt className="text-4xl text-secondary mx-auto mb-4" />
                    <h3 className="font-semibold text-primary mb-2">Address</h3>
                    <p className="text-gray-600 text-sm">123 Medical Street</p>
                    <p className="text-gray-600 text-sm">Health City, HC 12345</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50">
                  <CardContent className="p-6 text-center">
                    <FaClock className="text-4xl text-secondary mx-auto mb-4" />
                    <h3 className="font-semibold text-primary mb-2">Working Hours</h3>
                    <p className="text-gray-600 text-sm">Mon - Fri: 8:00 AM - 8:00 PM</p>
                    <p className="text-gray-600 text-sm">Sat - Sun: 9:00 AM - 5:00 PM</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
                <form className="space-y-5">
                  <Input type="text" placeholder="Your Name" required />
                  <Input type="email" placeholder="Your Email" required />
                  <Input type="text" placeholder="Subject" required />
                  <Textarea rows={6} placeholder="Your Message" required />
                  <Button type="submit" className="w-full">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-5">
          <div className="h-96 bg-gradient-to-br from-primary to-secondary rounded-xl flex flex-col items-center justify-center text-white">
            <FaMapMarkerAlt size={60} className="mb-5" />
            <p className="text-xl">Map Location</p>
          </div>
        </div>
      </section>
    </>
  );
}
