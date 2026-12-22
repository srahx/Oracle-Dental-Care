"use client";
import { useState, useEffect } from "react";
import { Mail, Phone, Globe, X, Code2 } from "lucide-react";
import styles from "./DeveloperCredit.module.css";

export default function DeveloperCredit() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      <button className={styles.creditButton} onClick={() => setIsOpen(true)}>
        Designed & Developed by <span className={styles.name}>Sofiur Rahaman</span>
      </button>

      {isOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close modal">
              <X size={24} />
            </button>
            
            <div className={styles.header}>
              <div className={styles.iconWrapper}>
                <Code2 size={32} />
              </div>
              <h2 className={styles.title}>Want a Website Like This?</h2>
              <p className={styles.description}>
                This premium platform was engineered by <strong>Sofiur Rahaman</strong>. 
                If you're looking to elevate your business with a stunning, high-performance website, let's connect!
              </p>
            </div>

            <div className={styles.contactLinks}>
              <a href="https://wa.me/918617001161" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                <div className={styles.iconBg}><Phone size={20} /></div>
                <div className={styles.linkText}>
                  <span className={styles.label}>WhatsApp / Call</span>
                  <strong className={styles.value}>+91 8617001161</strong>
                </div>
              </a>
              
              <a href="mailto:rahamansofiur697@gmail.com" className={styles.linkItem}>
                <div className={styles.iconBg}><Mail size={20} /></div>
                <div className={styles.linkText}>
                  <span className={styles.label}>Email Address</span>
                  <strong className={styles.value}>rahamansofiur697@gmail.com</strong>
                </div>
              </a>
              
              <a href="https://www.linkedin.com/in/rahamansofiur697/" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
                <div className={styles.iconBg}><Globe size={20} /></div>
                <div className={styles.linkText}>
                  <span className={styles.label}>Connect on</span>
                  <strong className={styles.value}>LinkedIn</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
