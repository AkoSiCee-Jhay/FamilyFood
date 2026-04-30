import React from 'react';

export const CustomerServedGraphic = () => (
  <svg viewBox="0 0 100 80" className="served-graphic-svg">
    <ellipse 
      cx="50" 
      cy="65" 
      rx="45" 
      ry="10" 
      fill="#e7d9c1" 
      stroke="#b18f68" 
      strokeWidth="1.5" 
    />
    <ellipse 
      cx="50" 
      cy="62" 
      rx="40" 
      ry="8" 
      fill="#fffdf6" 
      stroke="#b18f68" 
      strokeWidth="1" 
    />
    <path 
      className="graphic-bowl"
      d="M25,45 L75,45 Q70,70 50,70 Q30,70 25,45" 
      fill="#f2e8d7" 
      stroke="#b18f68" 
      strokeWidth="2" 
    />
    <ellipse 
      cx="50" 
      cy="45" 
      rx="25" 
      ry="5" 
      fill="#faf3e7" 
      stroke="#b18f68" 
      strokeWidth="1.5" 
    />
    <path 
      className="graphic-steam steam-line-1"
      d="M42,35 Q45,30 42,25 Q45,20 42,15" 
      stroke="#b18f68" 
      strokeWidth="1.5" 
      fill="none" 
      strokeDasharray="4 2"
    />
    <path 
      className="graphic-steam steam-line-2"
      d="M50,32 Q53,27 50,22 Q53,17 50,12" 
      stroke="#b18f68" 
      strokeWidth="1.5" 
      fill="none" 
      strokeDasharray="4 2"
    />
    <path 
      className="graphic-steam steam-line-3"
      d="M58,35 Q61,30 58,25 Q61,20 58,15" 
      stroke="#b18f68" 
      strokeWidth="1.5" 
      fill="none" 
      strokeDasharray="4 2"
    />
  </svg>
);