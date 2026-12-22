"use client";
import { useState } from "react";
import styles from "./Contact.module.css";
import { Download } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "General Checkup",
    date: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { installPWA } = usePWAInstall();

  const minDate = new Date(new Date().getTime() - (new Date().getTimezoneOffset() * 60000)).toISOString().split('T')[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (e.target.name === "date") {
      const selectedDate = new Date(e.target.value);
      // 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday
      if (selectedDate.getDay() === 3) {
        alert("Sorry, the clinic remains closed on Wednesday. Please choose another date.");
        setFormData({ ...formData, date: "" });
        return;
      }
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Open WhatsApp immediately to prevent browser popup blockers!
    const message = `Hello Oracle Dental Care! I would like to book an appointment.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Preferred Date:* ${formData.date}`;
    window.open(`https://wa.me/917001155847?text=${message}`, "_blank");

    // 2. Fallback to Mailto since FormSubmit API is currently experiencing a global outage
    const emailBody = `Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AService: ${formData.service}%0D%0APreferred Date: ${formData.date}`;
    window.location.href = `mailto:thessultana@gmail.com?subject=New Appointment Request from Website&body=${emailBody}`;

    setIsSuccess(true);

    setIsSubmitting(false);
    
    // Reset form after a few seconds
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: "", phone: "", service: "General Checkup", date: "" });
    }, 5000);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2>Get in <span className={styles.highlight}>Touch</span></h2>
          <p>Book your appointment today</p>
        </div>
        <div className={styles.contactContainer}>
          <div className={`glass-card ${styles.infoCard}`}>
            <h3>Clinic Information</h3>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Location</strong>
                <a href="https://maps.app.goo.gl/iZP9NK48bXQu7XGe9?g_st=aw" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  <p style={{ cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                    Mansayer More (near Mansayer Rural Hospital), Dubrajpur, 731123, Birbhum.
                  </p>
                </a>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📞</span>
              <div>
                <strong>Call & WhatsApp</strong>
                <p>+91 70011 55847</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>🕒</span>
              <div>
                <strong>Timings</strong>
                <p>9.30 AM - 1.30 PM & 4:00 PM - 7:00 PM (Everyday)</p>
                <p>Wednesday: Closed</p>
              </div>
            </div>
            
            <a href="https://wa.me/917001155847" target="_blank" rel="noreferrer" className={styles.whatsappBtn}>
              <span className={styles.waIcon}>💬</span> Message on WhatsApp
            </a>

            <div style={{ marginTop: '2rem', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14631.815340654054!2d87.36881985!3d23.79185115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f75b7b9b3e1fb3%3A0x1b4b1a1f3a2b1c2d!2sMansayer%20Rural%20Hospital!5e0!3m2!1sen!2sin!4v1716312345678!5m2!1sen!2sin" 
                width="100%" 
                height="250" 
                style={{ border: 0, display: 'block' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Oracle Dental Care Location"
              ></iframe>
            </div>
          </div>
          
          <div id="appointment" className={`glass-card ${styles.formCard}`}>
            <h3>Book an Appointment</h3>
            {isSuccess ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                <h4>Request Sent!</h4>
                <p>We have received your appointment request and will confirm shortly.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    placeholder="+91 9876543210" 
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="service">Service Required</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange}>
                    <option>General Checkup</option>
                    <option>Root Canal Treatment</option>
                    <option>Dental Implants</option>
                    <option>Teeth Whitening</option>
                    <option>Orthodontics</option>
                    <option>Cosmetic Dentistry</option>
                    <option>Tooth Extraction</option>
                    <option>Tooth Restoration</option>
                    <option>Dentures</option>
                    <option>Minor Surgical Procedures</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="date">Preferred Date</label>
                  <input 
                    type="date" 
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={minDate}
                    required 
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            )}

            <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
              <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Want faster access to our clinic?</p>
              <button 
                onClick={installPWA} 
                className="btn-secondary" 
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--primary-teal)', color: 'var(--primary-teal)', background: 'var(--soft-blue)', fontWeight: '600' }}
              >
                <Download size={18} />
                Install Oracle Dental App
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
