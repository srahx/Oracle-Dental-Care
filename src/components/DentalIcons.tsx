import React from 'react';

const S = "var(--dark-navy)"; // Stroke
const H = "var(--primary-teal)"; // Highlight
const B = "var(--soft-blue)"; // Background
const W = "1.5"; // Stroke width

const BaseTooth = ({ stroke = S }) => (
  <path 
    d="M12 21.5v-4.5c0-1-1-1.5-2-1.5s-2 .5-2 1.5v4.5c0 1.5-1.5 2-2.5 1-2.5-2-4-6.5-4-9 0-4 2-6.5 4.5-6.5 1.5 0 2.5 1 3 2 .5-1 1.5-2 3-2 2.5 0 4.5 2.5 4.5 6.5 0 2.5-1.5 7-4 9-1 1-2.5.5-2.5-1z" 
    stroke={stroke} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" fill="none" 
  />
);

export const CheckupIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth />
    <circle cx="17" cy="7" r="3.5" fill={B} stroke={S} strokeWidth={W} />
    <line x1="19.5" y1="9.5" x2="22" y2="12" stroke={S} strokeWidth={W} strokeLinecap="round" />
  </svg>
);

export const ImplantIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <path d="M7 9h10" stroke={S} strokeWidth={W} strokeLinecap="round"/>
    <path d="M8 5h8M9 5v4M15 5v4" stroke={S} strokeWidth={W} strokeLinecap="round" />
    <path d="M7 9l2.5 12a1 1 0 0 0 2 0l2.5-12" stroke={S} strokeWidth={W} strokeLinecap="round"/>
    <path d="M8.5 12h7M9 15h6M10 18h4" stroke={H} strokeWidth={W} strokeLinecap="round"/>
  </svg>
);

export const WhiteningIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth />
    <path d="M19 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill={H} stroke={S} strokeWidth="1" strokeLinejoin="round" />
    <path d="M15 7l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5.5-1z" fill={B} stroke={S} strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

export const BracesIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <path d="M3 12c0 4 3 7 9 7s9-3 9-7" stroke={S} strokeWidth={W} strokeLinecap="round" />
    <line x1="2" y1="12" x2="22" y2="12" stroke={S} strokeWidth={W} strokeLinecap="round" />
    <rect x="5" y="10" width="3" height="4" rx="1" stroke={S} strokeWidth={W} fill={B} />
    <rect x="10.5" y="10" width="3" height="4" rx="1" stroke={S} strokeWidth={W} fill={B} />
    <rect x="16" y="10" width="3" height="4" rx="1" stroke={S} strokeWidth={W} fill={B} />
  </svg>
);

export const SmileIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={S} strokeWidth={W} />
    <path d="M8 15c1.5 2 4.5 2 6 0" stroke={H} strokeWidth="2" strokeLinecap="round" />
    <path d="M9 9h.01M15 9h.01" stroke={S} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ExtractionIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth stroke={S} />
    <path d="M14 2l4-1 1 4" stroke={S} strokeWidth={W} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="19" y1="1" x2="14" y2="6" stroke={H} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const RestorationIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth />
    <path d="M12 2 L12 11" stroke={S} strokeWidth={W} strokeLinecap="round" strokeDasharray="2 2" fill="none" />
    <circle cx="18" cy="6" r="4" fill={B} stroke={S} strokeWidth={W} />
    <path d="M16.5 6l1 1 2-2" stroke={H} strokeWidth={W} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PainIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth />
    <path d="M12 5l-2 5h4l-2 5" stroke={H} strokeWidth={W} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 6l1-1M21 9l1-1M18 12l1 1" stroke={S} strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const RootCanalIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24">
    <BaseTooth />
    <path d="M9 16v4M15 16v4" stroke={H} strokeWidth={W} fill="none" strokeLinecap="round" />
    <path d="M12 6v6" stroke={S} strokeWidth={W} fill="none" strokeLinecap="round" />
  </svg>
);

export const DenturesIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <path d="M4 14c0 3 4 6 8 6s8-3 8-6" stroke={S} strokeWidth={W} strokeLinecap="round" />
    <path d="M5 10c0-3 3-6 7-6s7 3 7 6" stroke={S} strokeWidth={W} strokeLinecap="round" />
    <path d="M4 12h16" stroke={H} strokeWidth={W} strokeLinecap="round" />
    <path d="M8 10v4M12 10v4M16 10v4" stroke={S} strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const SurgeryIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="6" width="16" height="12" rx="2" stroke={S} strokeWidth={W} fill={B} />
    <path d="M9 12h6M12 9v6" stroke={H} strokeWidth={W} strokeLinecap="round" />
    <path d="M8 6V4a2 2 0 0 1 4 0v2" stroke={S} strokeWidth={W} strokeLinecap="round" />
  </svg>
);

export const XrayIcon = () => (
  <svg width="45" height="45" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="2" stroke={S} strokeWidth={W} />
    <path d="M12 8v4c0 1-.5 1.5-1 1.5s-1-.5-1-1.5v-2" stroke={H} strokeWidth={W} strokeLinecap="round" />
    <path d="M12 8v4c0 1 .5 1.5 1 1.5s1-.5 1-1.5v-2" stroke={H} strokeWidth={W} strokeLinecap="round" />
    <circle cx="12" cy="18" r="1" fill={S} />
  </svg>
);

export const StethoscopeIcon = () => (
  <svg width="55" height="55" viewBox="0 0 24 24" fill="none">
    <path d="M10.5 4.5h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z" stroke={S} strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 8H5a2 2 0 0 0-2 2v2c0 4.4 3.6 8 8 8h2a8 8 0 0 0 8-8v-2a2 2 0 0 0-2-2h-3" stroke={S} strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="18" cy="19" r="2" stroke={H} strokeWidth="1.5" />
    <path d="M18 10v7" stroke={S} strokeWidth="1.2" />
  </svg>
);

export const MedalIcon = () => (
  <svg width="55" height="55" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="9" r="5" stroke={S} strokeWidth="1.2" />
    <circle cx="12" cy="9" r="3" stroke={H} strokeWidth="1" />
    <path d="M9.5 13.5l-2 7 4.5-2.5 4.5 2.5-2-7" stroke={S} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

export const FemaleDoctorIcon = () => (
  <svg width="55" height="55" viewBox="0 0 24 24" fill="none">
    <path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke={S} strokeWidth="1.2" />
    <path d="M7 11c-1 0-2 1-2 2v2c0 2 3 4 7 4s7-2 7-4v-2c0-1-1-2-2-2" stroke={S} strokeWidth="1.2" strokeLinecap="round" />
    <path d="M10 11v3l2 2 2-2v-3" stroke={H} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);
