import React from "react";
import "./featurebar.css";

const features = [
  {
    titleLine1: "Curb-side",
    titleLine2: "pickup",
    // optional: replace icon with your own image by setting iconUrl
    icon: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden>
        <path d="M8 48h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M14 40l6-16h18l6 16" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none"/>
        <circle cx="22" cy="50" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="42" cy="50" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="6" y="18" width="10" height="6" rx="1.2" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
    ),
  },
  {
    titleLine1: "Free shipping on",
    titleLine2: "orders over Rs.25000",
    icon: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden>
        <rect x="10" y="18" width="34" height="22" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M18 18v-4h6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="18" cy="46" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="36" cy="46" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M44 26 l4 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
      </svg>
    ),
  },
  {
    titleLine1: "Low prices",
    titleLine2: "guaranteed",
    icon: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden>
        <rect x="12" y="12" width="20" height="28" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M14 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M40 20h10v20H40z" stroke="currentColor" strokeWidth="2" fill="none" />
        <text x="44" y="36" fontSize="12" fill="currentColor" fontFamily="sans-serif">%</text>
      </svg>
    ),
  },
  {
    titleLine1: "Available to",
    titleLine2: "you 24/7",
    icon: (
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden>
        <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M32 20v12l8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M50 32a18 18 0 0 1 -1 6" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M14 32a18 18 0 0 1 1 -6" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <section className="features-outer">
      <div className="features-inner">
        {features.map((f, i) => (
          <div key={i} className="feature-item">
            <div className="feature-icon" aria-hidden>
              {f.icon}
            </div>
            <div className="feature-text">
              <span className="feat-line1">{f.titleLine1}</span>
              <span className="feat-line2">{f.titleLine2}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
