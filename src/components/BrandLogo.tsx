/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export function BrandLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Elegant Diamond/Geometric shield */}
      <polygon 
        points="50,8 90,50 50,92 10,50" 
        stroke="#d4af37" 
        strokeWidth="4" 
        className="stroke-gold-500"
      />
      {/* Accent inner geometry */}
      <polygon 
        points="50,15 83,50 50,85 17,50" 
        stroke="#1c1917" 
        strokeWidth="2" 
      />
      {/* Stylized 'H' monogram on left */}
      <path 
        d="M32 35 V 65 M44 35 V 65 M32 50 H 44" 
        stroke="#ffffff" 
        strokeWidth="5.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      {/* Stylized 'K' monogram on right */}
      <path 
        d="M56 35 V 65 M68 35 L 56 48 L 68 62" 
        stroke="#d4af37" 
        strokeWidth="5.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="stroke-gold-500"
      />
      {/* Center focus glowing gold dot */}
      <circle cx="50" cy="50" r="3" fill="#d4af37" className="fill-gold-500" />
    </svg>
  );
}
