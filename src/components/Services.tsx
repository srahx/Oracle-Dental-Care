"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.css";
import { motion, AnimatePresence } from "framer-motion";

import { 
  CheckupIcon, ImplantIcon, WhiteningIcon, BracesIcon, SmileIcon, 
  ExtractionIcon, RestorationIcon, RootCanalIcon, DenturesIcon, 
  SurgeryIcon, XrayIcon 
} from "./DentalIcons";

const servicesList = [
  {
    title: "Root Canal Treatment",
    description: "Painless root canal procedures to save your natural teeth.",
    icon: <RootCanalIcon />,
    imageUrl: "/root_canal.png"
  },
  {
    title: "Dental Implants",
    description: "Permanent and natural-looking replacement for missing teeth.",
    icon: <ImplantIcon />,
    imageUrl: "/dental_implants.png"
  },
  {
    title: "Teeth Whitening",
    description: "Professional whitening for a brighter, more confident smile.",
    icon: <WhiteningIcon />,
    imageUrl: "/teeth_whitening.png"
  },
  {
    title: "Orthodontics",
    description: "Invisalign and braces to perfectly align your teeth.",
    icon: <BracesIcon />,
    imageUrl: "/orthodontics.png"
  },
  {
    title: "Cosmetic Dentistry",
    description: "Veneers and smile makeovers to enhance your aesthetics.",
    icon: <SmileIcon />,
    imageUrl: "/cosmetic_dentistry.png"
  },
  {
    title: "General Checkup",
    description: "Comprehensive oral exams, scaling, and polishing.",
    icon: <CheckupIcon />,
    imageUrl: "/general_checkup.png"
  },
  {
    title: "Tooth Extraction",
    description: "Safe simple and surgical extraction of tooth.",
    icon: <ExtractionIcon />,
    imageUrl: "/tooth_extraction.png"
  },
  {
    title: "Tooth Restoration",
    description: "High-quality restoration of decayed or damaged tooth.",
    icon: <RestorationIcon />,
    imageUrl: "/tooth_restoration.png"
  },
  {
    title: "Dentures",
    description: "Removable partial, fixed partial, complete, and flexible dentures.",
    icon: <DenturesIcon />,
    imageUrl: "/dentures.png"
  },
  {
    title: "Minor Surgical Procedures",
    description: "Expert care for various minor oral surgical procedures.",
    icon: <SurgeryIcon />,
    imageUrl: "/minor_surgeries.png"
  },
  {
    title: "Digital X-Ray / RVG (IOPA)",
    description: "Painless and accurate digital diagnosis with futuristic clean medical technology.",
    icon: <XrayIcon />,
    imageUrl: "/posters/poster4.png"
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className={`container`}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2>Our <span className={styles.highlight}>Services</span></h2>
          <p>Comprehensive dental care tailored to your needs</p>
        </motion.div>
        <div className={styles.grid}>
          {servicesList.map((service, index) => (
            <motion.div 
              key={index} 
              className={`glass-card ${styles.card}`}
              onClick={() => setSelectedService(service)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={styles.icon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div 
            className={styles.modalOverlay} 
            onClick={() => setSelectedService(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className={styles.modalContent} 
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <button className={styles.closeButton} onClick={() => setSelectedService(null)}>
                &times;
              </button>
              <div className={styles.modalImageWrapper}>
                <Image 
                  src={selectedService.imageUrl} 
                  alt={selectedService.title} 
                  fill 
                  className={styles.modalImage} 
                />
              </div>
              <div className={styles.modalBody}>
                <h3>{selectedService.title}</h3>
                <p>{selectedService.description}</p>
                <Link href="#contact" className="btn-primary" onClick={() => setSelectedService(null)}>
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
