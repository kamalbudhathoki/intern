'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import { Button } from './ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="bg-primary text-white py-2.5">
        <div className="container mx-auto px-5 flex justify-between items-center">
          <div className="flex gap-8">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-sm hover:text-secondary transition">
              <FaPhone /> +1 (234) 567-890
            </a>
            <a href="mailto:info@meddical.com" className="flex items-center gap-2 text-sm hover:text-secondary transition">
              <FaEnvelope /> info@meddical.com
            </a>
          </div>
        </div>
      </div>
      
      <nav className="py-4">
        <div className="container mx-auto px-5 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
            <span className="bg-secondary text-white w-10 h-10 flex items-center justify-center rounded-full text-xl">+</span>
            MEDDICAL
          </Link>
          
          <button 
            className="lg:hidden text-2xl text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
          
          <ul className={`${isMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row absolute lg:relative top-full left-0 right-0 lg:top-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none p-5 lg:p-0 gap-8 items-center`}>
            <li><Link href="/" className="text-primary font-medium hover:text-secondary transition">Home</Link></li>
            <li><Link href="/about" className="text-primary font-medium hover:text-secondary transition">About</Link></li>
            <li><Link href="/services" className="text-primary font-medium hover:text-secondary transition">Services</Link></li>
            <li><Link href="/doctors" className="text-primary font-medium hover:text-secondary transition">Doctors</Link></li>
            <li><Link href="/departments" className="text-primary font-medium hover:text-secondary transition">Departments</Link></li>
            <li><Link href="/news" className="text-primary font-medium hover:text-secondary transition">News</Link></li>
            <li><Link href="/contact" className="text-primary font-medium hover:text-secondary transition">Contact</Link></li>
            <li>
              <Button asChild className="rounded-full">
                <Link href="/appointment">Book Appointment</Link>
              </Button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
