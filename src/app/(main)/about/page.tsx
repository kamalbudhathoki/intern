import { FaAward, FaUsers, FaHospital, FaHeartbeat } from 'react-icons/fa';
import styles from './page.module.css';

export default function About() {
  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <h1>About Us</h1>
          <p>Learn more about our mission and values</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2>Welcome to MEDDICAL Hospital</h2>
              <p>
                MEDDICAL Hospital has been at the forefront of healthcare excellence for over two decades. 
                We are committed to providing compassionate, high-quality medical care to our community.
              </p>
              <p>
                Our state-of-the-art facilities, combined with our team of experienced healthcare professionals, 
                ensure that every patient receives personalized attention and the best possible treatment outcomes.
              </p>
              <p>
                We believe in a patient-centered approach, where your health and well-being are our top priorities. 
                From routine checkups to complex surgical procedures, we are here to support you every step of the way.
              </p>
            </div>
            <div className={styles.aboutImage}>
              <div className={styles.imagePlaceholder}>
                <FaHospital size={100} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.valuesSection}`}>
        <div className="container">
          <div className="sectionTitle">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className={`grid grid4`}>
            {[
              { icon: <FaHeartbeat />, title: 'Compassion', desc: 'We treat every patient with empathy and care' },
              { icon: <FaAward />, title: 'Excellence', desc: 'We strive for the highest standards in healthcare' },
              { icon: <FaUsers />, title: 'Teamwork', desc: 'We collaborate to provide the best care' },
              { icon: <FaHospital />, title: 'Innovation', desc: 'We embrace new technologies and methods' },
            ].map((value, index) => (
              <div key={index} className="card">
                <div className={styles.valueIcon}>{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.missionSection}`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <h3>Our Mission</h3>
              <p>
                To provide exceptional healthcare services that improve the health and well-being of our community 
                through compassionate care, medical excellence, and innovative treatments.
              </p>
            </div>
            <div className={styles.missionCard}>
              <h3>Our Vision</h3>
              <p>
                To be the leading healthcare provider in the region, recognized for our commitment to patient care, 
                medical innovation, and community health improvement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
