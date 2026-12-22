"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import LiveStatus from "./LiveStatus";
import styles from "./Navbar.module.css";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "next-themes";
import { usePWAInstall } from "../hooks/usePWAInstall";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { isInstallable, installPWA } = usePWAInstall();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Link href="/" className={styles.logo}>
            <Image src="/logo-premium.png" alt="Oracle Dental Care Logo" width={50} height={50} className={styles.logoImage} />
            <span className={styles.logoText}>Oracle Dental Care</span>
          </Link>
          <div className={styles.statusWrapper}>
            <LiveStatus />
          </div>
        </div>
        
        {/* Desktop Links */}
        <div className={styles.navLinks}>
          <Link href="/#about">About</Link>
          <Link href="/#services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/#contact">Contact</Link>
        </div>

        {/* Action Buttons */}
        <div className={styles.navActions}>
          {mounted && (
            <button 
              className={styles.themeToggleBtn}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button className={styles.installBtnDesktop} onClick={installPWA} aria-label="Install App">
            <Download size={18} />
            <span>Install App</span>
          </button>
          <Link href="/#appointment" className={`btn-primary ${styles.bookBtn}`}>
            Book Appointment
          </Link>
          <button 
            className={styles.hamburgerBtn}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/#about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="/#services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
          <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <Link href="/#appointment" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)}>
            Book Appointment
          </Link>
          <button className={styles.installBtnMobile} onClick={() => { installPWA(); setIsMobileMenuOpen(false); }}>
            <Download size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle', marginBottom: '2px' }} />
            Install App
          </button>
        </div>
      )}
    </nav>
  );
}
