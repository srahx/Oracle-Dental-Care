"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./BeforeAfterSlider.module.css";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(event.target.value));
  };

  return (
    <section className={`section ${styles.baSection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2>Transforming <span className={styles.highlight}>Smiles</span></h2>
          <p>See the real difference our premium treatments can make.</p>
        </div>

        <div className={styles.sliderContainer}>
          <div className={styles.imageContainer}>
            {/* After Image (Background) */}
            <Image 
              src="/gallery/after.png" 
              alt="After Treatment" 
              fill 
              className={styles.image} 
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.labelAfter}>After</div>

            {/* Before Image (Foreground clipped) */}
            <div 
              className={styles.beforeImageContainer} 
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image 
                src="/gallery/before.png" 
                alt="Before Treatment" 
                fill 
                className={styles.image}
                style={{ objectFit: 'cover' }}
              />
              <div className={styles.labelBefore}>Before</div>
            </div>

            {/* Slider Divider */}
            <div 
              className={styles.sliderLine} 
              style={{ left: `${sliderPosition}%` }}
            >
              <div className={styles.sliderButton}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m11 17-5-5 5-5"/>
                  <path d="m13 17 5-5-5-5"/>
                </svg>
              </div>
            </div>

            {/* Invisible native range input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className={styles.rangeInput}
              aria-label="Smile comparison slider"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
