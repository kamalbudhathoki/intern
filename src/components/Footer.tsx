import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16 mt-20">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="flex items-center gap-2 text-2xl font-bold mb-5">
              <span className="bg-secondary w-9 h-9 flex items-center justify-center rounded-full text-lg">+</span>
              MEDDICAL
            </h3>
            <p className="text-blue-200 leading-relaxed mb-5">
              Leading the way in medical excellence, providing compassionate care and innovative treatments.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition">
                <FaFacebook />
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition">
                <FaTwitter />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition">
                <FaInstagram />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition">
                <FaLinkedin />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-blue-200 hover:text-secondary transition">About Us</Link></li>
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Services</Link></li>
              <li><Link href="/doctors" className="text-blue-200 hover:text-secondary transition">Doctors</Link></li>
              <li><Link href="/departments" className="text-blue-200 hover:text-secondary transition">Departments</Link></li>
              <li><Link href="/news" className="text-blue-200 hover:text-secondary transition">News</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-5">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Emergency Care</Link></li>
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Surgery</Link></li>
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Cardiology</Link></li>
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Pediatrics</Link></li>
              <li><Link href="/services" className="text-blue-200 hover:text-secondary transition">Laboratory</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start text-blue-200">
                <FaMapMarkerAlt className="mt-1 text-secondary flex-shrink-0" />
                <span>123 Medical Street, Health City, HC 12345</span>
              </li>
              <li className="flex gap-3 items-start text-blue-200">
                <FaPhone className="mt-1 text-secondary flex-shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex gap-3 items-start text-blue-200">
                <FaEnvelope className="mt-1 text-secondary flex-shrink-0" />
                <span>info@meddical.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-5 text-center text-blue-200">
          <p>&copy; 2026 MEDDICAL Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
