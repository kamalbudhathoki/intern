import Link from 'next/link';
import { FaAmbulance, FaUserMd, FaHospital, FaFlask, FaHeartbeat, FaStethoscope } from 'react-icons/fa';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>Caring for Life</h1>
            <p>Leading the way in medical excellence, providing compassionate care and innovative treatments</p>
            <div className={styles.heroButtons}>
              <Link href="/appointment" className="btn">Book Appointment</Link>
              <Link href="/services" className="btn btnOutline">Our Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <div className={`grid grid3 ${styles.featuresGrid}`}>
            <div className={styles.featureCard}>
              <FaAmbulance className={styles.featureIcon} />
              <h3>Emergency Care</h3>
              <p>24/7 emergency services with expert medical staff</p>
            </div>
            <div className={styles.featureCard}>
              <FaUserMd className={styles.featureIcon} />
              <h3>Expert Doctors</h3>
              <p>Highly qualified and experienced medical professionals</p>
            </div>
            <div className={styles.featureCard}>
              <FaHospital className={styles.featureIcon} />
              <h3>Modern Facilities</h3>
              <p>State-of-the-art equipment and comfortable environment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionTitle">
            <h2>Our Services</h2>
            <p>Comprehensive healthcare services for all your medical needs</p>
          </div>
          <div className={`grid grid3`}>
            {[
              { icon: <FaHeartbeat />, title: 'Cardiology', desc: 'Expert heart care and treatment' },
              { icon: <FaUserMd />, title: 'Pediatrics', desc: 'Specialized care for children' },
              { icon: <FaFlask />, title: 'Laboratory', desc: 'Advanced diagnostic services' },
              { icon: <FaStethoscope />, title: 'General Medicine', desc: 'Comprehensive health checkups' },
              { icon: <FaAmbulance />, title: 'Emergency', desc: '24/7 emergency services' },
              { icon: <FaHospital />, title: 'Surgery', desc: 'Advanced surgical procedures' },
            ].map((service, index) => (
              <div key={index} className="card">
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link href="/services" className={styles.serviceLink}>Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.aboutSection}`}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImage}>
              <div className={styles.imagePlaceholder}>
                <FaHospital size={100} />
              </div>
            </div>
            <div className={styles.aboutContent}>
              <h2>Welcome to MEDDICAL</h2>
              <p>
                We are committed to providing the highest quality healthcare services to our community. 
                With state-of-the-art facilities and a team of experienced medical professionals, 
                we ensure that every patient receives personalized care and attention.
              </p>
              <p>
                Our hospital has been serving the community for over 20 years, continuously improving 
                our services and expanding our capabilities to meet the evolving healthcare needs.
              </p>
              <Link href="/about" className="btn">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.statsSection}`}>
        <div className="container">
          <div className={`grid grid4`}>
            {[
              { number: '1000+', label: 'Happy Patients' },
              { number: '50+', label: 'Expert Doctors' },
              { number: '20+', label: 'Years Experience' },
              { number: '15+', label: 'Departments' },
            ].map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionTitle">
            <h2>Book an Appointment</h2>
            <p>Schedule your visit with our expert doctors</p>
          </div>
          <div className={styles.ctaBox}>
            <p>Need medical attention? Book an appointment with our specialists today.</p>
            <Link href="/appointment" className="btn">Book Now</Link>
          </div>
        </div>
      </section>
    </>
  );
}
