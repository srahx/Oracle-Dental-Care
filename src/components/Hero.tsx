"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ShieldPlus, Users, Clock, Smile, Star, ShieldCheck, Activity, Zap, CheckCircle2, Calendar, Phone, MapPin } from "lucide-react";
import { useSwipe } from "../hooks/useSwipe";

const slides = [
  {
    id: 1,
    topHeading: "Life-Changing",
    topHeadingHighlight: "Dental Care.",
    title: "TRANSFORMING LIVES,",
    highlight: "ONE SMILE AT A TIME.",
    subtitle: "Experience 100% painless, world-class dental treatments designed to restore your confidence.",
    features: [
      { icon: <Sparkles size={24} />, text: "Advanced\nTechnology" },
      { icon: <ShieldPlus size={24} />, text: "Painless\nTreatments" },
      { icon: <Users size={24} />, text: "1500+\nHappy Patients" },
      { icon: <Clock size={24} />, text: "Zero\nWaiting Time" }
    ],
    image: "/posters/poster1.png",
  },
  {
    id: 2,
    topHeading: "Cosmetic Makeovers.",
    topHeadingHighlight: "Your Dream Smile.",
    title: "UNLOCK YOUR",
    highlight: "TRUE CONFIDENCE.",
    subtitle: "Premium cosmetic dentistry crafted by specialists for a flawless, natural-looking aesthetic.",
    features: [
      { icon: <Smile size={24} />, text: "Smile\nMakeover" },
      { icon: <Star size={24} />, text: "Premium\nAesthetics" },
      { icon: <ShieldCheck size={24} />, text: "Safe &\nPainless" },
      { icon: <CheckCircle2 size={24} />, text: "Instant\nResults" }
    ],
    image: "/posters/poster2.png",
  },
  {
    id: 3,
    topHeading: "Advanced Diagnostics.",
    topHeadingHighlight: "Ultimate Accuracy.",
    title: "DIGITAL X-RAY",
    highlight: "& RVG (IOPA).",
    subtitle: "Experience high-tech, painless, and highly accurate dental diagnostics with instant digital reports.",
    features: [
      { icon: <Activity size={24} />, text: "Digital\nX-Ray" },
      { icon: <CheckCircle2 size={24} />, text: "RVG\n(IOPA)" },
      { icon: <Zap size={24} />, text: "Fast\nReports" },
      { icon: <ShieldPlus size={24} />, text: "Low\nRadiation" }
    ],
    image: "/posters/poster4.png",
  },
  {
    id: 4,
    topHeading: "Complete Care.",
    topHeadingHighlight: "Tooth Restoration.",
    title: "EAT, SPEAK, &",
    highlight: "SMILE FREELY.",
    subtitle: "Restore damaged or missing teeth with permanent, natural-looking implants and advanced restoration.",
    features: [
      { icon: <Smile size={24} />, text: "Natural\nLook" },
      { icon: <ShieldPlus size={24} />, text: "Advanced\nCare" },
      { icon: <Star size={24} />, text: "Lasting\nResults" },
      { icon: <CheckCircle2 size={24} />, text: "Painless\nProcedure" }
    ],
    image: "/posters/poster5.png",
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000); // Slide every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const swipeHandlers = useSwipe({
    onSwipedLeft: nextSlide, // Swiping left moves to next image
    onSwipedRight: prevSlide, // Swiping right moves to previous image
  });

  return (
    <section className={styles.heroSection}>
      <div 
        className={styles.carouselContainer}
        {...swipeHandlers}
      >
        <div 
          className={styles.slider} 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className={styles.slide}>
              {/* Image side (Right) */}
              <div className={styles.imageWrapper}>
                <Image
                  src={slide.image}
                  alt={slide.highlight || "Slide Background"}
                  fill
                  priority={slide.id === 1}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`${styles.backgroundImage} ${styles[`bgSlide${slide.id}`]}`}
                />
                <div className={styles.fadeOverlay}></div>
              </div>
              
              {/* Text side (Left) */}
              <div className={`container ${styles.slideContentContainer}`}>
                <AnimatePresence mode="wait">
                  {currentSlide === slide.id - 1 && (
                    <motion.div 
                      key={slide.id}
                      className={styles.textContent}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      {slide.topHeading && (
                        <div className={styles.topHeading}>
                          {slide.topHeading} <span className={styles.topHighlight}>{slide.topHeadingHighlight}</span>
                          <div className={styles.divider}></div>
                        </div>
                      )}

                      <h1 className={styles.title}>
                        {slide.title} <br />
                        <span className={styles.highlight}>{slide.highlight}</span>
                      </h1>
                      <p className={styles.subtitle}>{slide.subtitle}</p>

                      {slide.features && (
                        <div className={styles.featuresList}>
                          {slide.features.map((f, i) => (
                            <motion.div 
                              key={i} 
                              className={styles.featureItem}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + (i * 0.1), duration: 0.5 }}
                            >
                              <span className={styles.featureIcon}>{f.icon}</span>
                              <span className={styles.featureText}>{f.text}</span>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button className={`${styles.navButton} ${styles.prevButton}`} onClick={prevSlide} aria-label="Previous Slide">
          &#10094;
        </button>
        <button className={`${styles.navButton} ${styles.nextButton}`} onClick={nextSlide} aria-label="Next Slide">
          &#10095;
        </button>
      </div>

      {/* Info Bar at the Bottom */}
      <div className={`container ${styles.infoBarContainer}`}>
        <div className={styles.infoBar}>
          <div className={styles.infoContact}>
            <Link href="#appointment" className={styles.bookBtn}>
              <Calendar size={18} /> BOOK APPOINTMENT
            </Link>
            <a href="tel:7001155847" className={styles.phoneLink}>
              <Phone size={18} /> 7001155847
            </a>
          </div>
          
          <div className={styles.infoAddress}>
            <MapPin size={24} className={styles.addressIcon} />
            <p>Mansayer More,<br/>(near Mansayer Rural Hospital),<br/>Dubrajpur, 731123,<br/>Birbhum.</p>
          </div>

          <div className={styles.infoBadge}>
            <div className={styles.badgeIcon}>
              <ShieldCheck size={28} />
            </div>
            <span>EXPERT CARE<br/>FOR EVERY SMILE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
