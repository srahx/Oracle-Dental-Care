import { Phone, MessageCircle } from "lucide-react";
import styles from "./FloatingActions.module.css";

export default function FloatingActions() {
  return (
    <div className={styles.container}>
      <a href="tel:+917001155847" className={`${styles.actionBtn} ${styles.phoneBtn}`} aria-label="Call Us">
        <Phone size={24} />
      </a>
      <a 
        href="https://wa.me/917001155847?text=Hello Doctor, I want to book an appointment." 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`${styles.actionBtn} ${styles.whatsappBtn}`}
        aria-label="WhatsApp Us"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
