import Link from "next/link";
import Image from "next/image";
import DeveloperCredit from "./DeveloperCredit";
import styles from "./Footer.module.css";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brand}>
          <div className={styles.logoWrapper}>
            <Image src="/logo-premium.png" alt="Oracle Dental Care Logo" width={45} height={45} style={{ objectFit: 'contain' }} />
            <h2>Oracle Dental Care</h2>
          </div>
          <p>Providing world-class dental services with a gentle touch. As a leading dental clinic near Suri and Dubrajpur, your smile is our priority. Visit the best dentist in Birbhum for all your needs.</p>
        </div>
        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/#about">About Us</Link></li>
            <li><Link href="/#services">Our Services</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/#contact">Contact & Booking</Link></li>
          </ul>
        </div>
        <div className={styles.social}>
          <h3>Connect With Us</h3>
          <div className={styles.socialIcons}>
            <a href="https://wa.me/917001155847" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="https://instagram.com/Oracle_dentalcare" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="mailto:oracledentalcare7806@gmail.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </div>
      <div className={styles.bottomBarWrapper}>
        <div className={`container ${styles.bottomBar}`}>
          <p>&copy; {new Date().getFullYear()} Oracle Dental Care. All rights reserved.</p>
          <DeveloperCredit />
        </div>
      </div>
    </footer>
  );
}
