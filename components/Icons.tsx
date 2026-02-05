import React from 'react';

export const CarIconSVG: React.FC<{ color: string }> = ({ color }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 45H90V55C90 59.4183 86.4183 63 82 63H18C13.5817 63 10 59.4183 10 55V45Z" fill={color} />
    <path d="M20 45L25 25H75L80 45H20Z" fill={color} fillOpacity="0.8" />
    <circle cx="25" cy="55" r="6" fill="#333" />
    <circle cx="75" cy="55" r="6" fill="#333" />
    <rect x="22" y="28" width="56" height="14" rx="2" fill="#111" fillOpacity="0.2" />
  </svg>
);

export const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.2" />
    <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
