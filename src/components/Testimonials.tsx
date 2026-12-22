"use client";
import { useState } from "react";
import styles from "./Testimonials.module.css";
import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Soumik Chatterjee",
    role: "Root Canal Patient",
    text: "The best dental clinic I've ever visited in Birbhum! The doctor was very patient, explained the whole root canal process, and I honestly felt zero pain.",
    rating: 5,
    initial: "S",
    color: "linear-gradient(135deg, #0d9488, #0f766e)"
  },
  {
    id: 2,
    name: "Ayesha Rahman",
    role: "Smile Makeover",
    text: "Extremely clean and hygienic clinic. Got my teeth whitening done here and the results were instant and fantastic. Highly recommend!",
    rating: 5,
    initial: "A",
    color: "linear-gradient(135deg, #f59e0b, #d97706)"
  },
  {
    id: 3,
    name: "Arijit Roy",
    role: "Dental Implants",
    text: "Very affordable compared to other premium clinics. They don't push unnecessary treatments. Genuine doctors and great service.",
    rating: 5,
    initial: "A",
    color: "linear-gradient(135deg, #3b82f6, #2563eb)"
  },
  {
    id: 4,
    name: "Tania Khatun",
    role: "General Checkup",
    text: "I used to fear dentists, but the team at Oracle changed that completely. The environment is so calming and the staff is incredibly polite.",
    rating: 5,
    initial: "T",
    color: "linear-gradient(135deg, #8b5cf6, #6d28d9)"
  },
  {
    id: 5,
    name: "Anik Pal",
    role: "Orthodontics",
    text: "Got my invisible aligners from here. The progress has been amazing and the doctor is always available to answer my doubts via WhatsApp.",
    rating: 5,
    initial: "A",
    color: "linear-gradient(135deg, #ef4444, #b91c1c)"
  },
  {
    id: 6,
    name: "Saba Noor",
    role: "Kids Dentistry",
    text: "My 6-year-old had a cavity and was terrified. The doctor was basically a magician, calmed him down, and did the filling without a single tear!",
    rating: 5,
    initial: "S",
    color: "linear-gradient(135deg, #ec4899, #be185d)"
  }
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.testimonialsSection}`}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Real Patient <span className={styles.highlight}>Transformations</span></h2>
          <p>Don't just take our word for it. Read the real stories from our patients.</p>
          
          <div className={styles.googleBadge}>
            <div className={styles.googleLogo}>G</div>
            <div className={styles.googleStats}>
              <div className={styles.googleStars}>
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
                <Star size={16} fill="#F59E0B" color="#F59E0B" />
              </div>
              <span><strong>4.9/5</strong> based on 150+ reviews</span>
            </div>
          </div>
        </motion.div>

        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <motion.div 
              key={t.id} 
              className={styles.testimonialCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.avatar} style={{ background: t.color }}>
                  {t.initial}
                </div>
                <div className={styles.patientInfo}>
                  <h3 className={styles.name}>
                    {t.name} <CheckCircle size={14} className={styles.verifiedIcon} />
                  </h3>
                  <span className={styles.role}>{t.role}</span>
                </div>
                <div className={styles.cardStars}>
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                </div>
              </div>
              <p className={styles.text}>"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
