"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";
import { useSwipe } from "../hooks/useSwipe";

type MediaItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
};

const mediaItems: MediaItem[] = [
  { type: "video", src: "/clinic.mp4", poster: "/clinic.png", alt: "Clinic Video Tour" },
  { type: "image", src: "/gallery/1.png", alt: "Gallery Image 1" },
  { type: "image", src: "/gallery/2.png", alt: "Gallery Image 2" },
  { type: "image", src: "/gallery/3.png", alt: "Gallery Image 3" },
  { type: "image", src: "/gallery/4.png", alt: "Gallery Image 4" },
  { type: "image", src: "/posters/poster5.png", alt: "Tooth Restoration Before & After" },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = () => setSelectedIndex(null);

  const next = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev! + 1));
    }
  };

  const prev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev! - 1));
    }
  };

  const swipeHandlers = useSwipe({
    onSwipedLeft: next,
    onSwipedRight: prev,
  });

  const selectedMedia = selectedIndex !== null ? mediaItems[selectedIndex] : null;

  return (
    <section id="gallery" className={`section ${styles.gallery}`}>
      <div className="container">
        <div className={styles.header}>
          <h2>Clinic <span className={styles.highlight}>Gallery</span></h2>
          <p>Take a tour of our modern facilities and clinic environment</p>
        </div>
        
        <div className={styles.grid}>
          {mediaItems.map((item, index) => (
            <div 
              key={index} 
              className={styles.thumbnailWrapper}
              onClick={() => setSelectedIndex(index)}
            >
              <Image 
                src={item.poster || item.src} 
                alt={item.alt} 
                fill 
                className={styles.image} 
                sizes="(max-width: 768px) 50vw, 25vw" 
              />
              {item.type === "video" && <div className={styles.videoBadge}>▶</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div className={styles.modalOverlay} onClick={closeLightbox}>
          <div 
            className={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
            {...swipeHandlers}
          >
            <button className={styles.closeBtn} onClick={closeLightbox}>&times;</button>
            {/* Desktop Navigation Arrows inside Lightbox */}
            <button className={`${styles.navButton} ${styles.prevButton}`} onClick={(e) => { e.stopPropagation(); prev(); }}>&#10094;</button>
            <button className={`${styles.navButton} ${styles.nextButton}`} onClick={(e) => { e.stopPropagation(); next(); }}>&#10095;</button>
            
            {selectedMedia.type === "video" ? (
              <video 
                src={selectedMedia.src} 
                controls 
                autoPlay 
                className={styles.modalVideo}
              />
            ) : (
              <div style={{ position: "relative", width: "100%", height: "80vh" }}>
                <Image 
                  src={selectedMedia.src} 
                  alt={selectedMedia.alt} 
                  fill
                  className={styles.modalImage}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
