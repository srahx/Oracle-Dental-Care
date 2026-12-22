"use client";
import Image from "next/image";
import styles from "./About.module.css";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <motion.div 
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Know Your <span className={styles.highlight}>Doctors</span></h2>
          <p className={styles.subtitle}>Our team of experienced and dedicated dental specialists</p>
        </motion.div>

        <div className={styles.doctorsList}>
          {/* Doctor 1 */}
          <motion.div 
            className={styles.doctorCard}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.imageColumn}>
              <div className={styles.imageWrapper}>
                <Image
                  src="/doctor.jpeg"
                  alt="Dr. Sahinur Rahaman"
                  fill
                  className={styles.image}
                  priority
                />
                <div className={styles.experienceBadge}>
                  <span className={styles.years}>6+</span>
                  <span className={styles.text}>Years of<br/>Experience</span>
                </div>
              </div>
            </div>
            <div className={styles.contentColumn}>
              <h3 className={styles.doctorName}>Dr. Sahinur Rahaman</h3>
              <p className={styles.doctorTitle}>Oral & Dental Surgeon | BDS (Hons)</p>
              <p className={styles.description}>
                Dr. Sahinur Rahaman is a highly skilled Root Canal Specialist and Dental Surgeon in Dubrajpur. Dedicated to providing advanced, painless, and patient-focused dental care, he has 6+ years of experience as a trusted dentist in Birbhum, focusing on delivering effective treatments with comfort, precision, and care. His commitment to quality treatment and patient satisfaction ensures the best possible dental experience for every patient.
              </p>
              <ul className={styles.qualifications}>
                <li>✔ BDS (Hons)</li>
                <li>✔ Oral & Dental Surgeon</li>
                <li>✔ 6+ Years of Experience</li>
                <li>✔ Patient-Centered Dental Care</li>
              </ul>
            </div>
          </motion.div>

          {/* Doctor 2 */}
          <motion.div 
            className={styles.doctorCard}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.imageColumn}>
              <div className={styles.imageWrapper}>
                <Image
                  src="/doctor2.png"
                  alt="Dr. Yasminara Khatun"
                  fill
                  className={styles.image}
                />
                <div className={styles.experienceBadge}>
                  <span className={styles.years}>6+</span>
                  <span className={styles.text}>Years of<br/>Experience</span>
                </div>
              </div>
            </div>
            <div className={styles.contentColumn}>
              <h3 className={styles.doctorName}>Dr. Yasminara Khatun</h3>
              <p className={styles.doctorTitle}>Oral & Dental Surgeon | BDS (Hons)</p>
              <p className={styles.description}>
                Dr. Yasminara Khatun is a compassionate and dedicated Oral & Dental Surgeon committed to delivering modern, painless, and patient-friendly dental care. With expertise in advanced dental treatments and a focus on precision and comfort, she ensures every patient receives personalized care in a calm and professional environment. Her goal is to provide healthy, confident smiles through quality treatment and trusted dental solutions.
              </p>
              <ul className={styles.qualifications}>
                <li>✔ BDS (Hons)</li>
                <li>✔ Oral & Dental Surgeon</li>
                <li>✔ 6+ Years of Experience</li>
                <li>✔ Advanced & Painless Dental Care</li>
              </ul>
            </div>
          </motion.div>
        </div>



      </div>
    </section>
  );
}
