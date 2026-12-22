"use client";
import { useState, useEffect } from "react";

export default function LiveStatus() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const checkStatus = () => {
      const now = new Date();
      const istTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
      
      const day = istTime.getDay(); // 0 = Sunday, 3 = Wednesday
      const hour = istTime.getHours();
      const minutes = istTime.getMinutes();
      const timeInMinutes = hour * 60 + minutes;

      // Closed on Wednesday
      if (day === 3) {
        setIsOpen(false);
        return;
      }

      // 9:30 AM (570) to 1:30 PM (810)
      const isMorningOpen = timeInMinutes >= 570 && timeInMinutes < 810;
      // 4:00 PM (960) to 7:00 PM (1140)
      const isEveningOpen = timeInMinutes >= 960 && timeInMinutes < 1140;

      setIsOpen(isMorningOpen || isEveningOpen);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return null; // Prevent hydration mismatch

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '0.85rem',
      fontWeight: 600,
      backgroundColor: isOpen ? 'rgba(37, 211, 102, 0.1)' : 'rgba(255, 59, 48, 0.1)',
      color: isOpen ? '#1e9b4b' : '#ff3b30',
      padding: '4px 10px',
      borderRadius: '20px',
      border: `1px solid ${isOpen ? 'rgba(37, 211, 102, 0.2)' : 'rgba(255, 59, 48, 0.2)'}`
    }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: isOpen ? '#25D366' : '#ff3b30',
        boxShadow: `0 0 8px ${isOpen ? '#25D366' : '#ff3b30'}`
      }}></div>
      {isOpen ? 'Open Now' : 'Closed'}
    </div>
  );
}
