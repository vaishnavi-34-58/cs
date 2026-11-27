import React from "react";

export function EnquirySearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Base shadow plate */}
      <path d="M14 26L34 14L54 26L34 38L14 26Z" fill="#38BDF8" fillOpacity="0.22" />
      <path d="M14 26L34 38V42L14 30V26Z" fill="#0284C7" fillOpacity="0.4" />
      <path d="M34 38L54 26V30L34 42V38Z" fill="#0369A1" fillOpacity="0.4" />
      {/* White document face */}
      <path d="M16 23L34 12L52 23L34 34L16 23Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
      {/* Document content lines */}
      <path d="M24 23L34 17L44 23" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 27L34 22L42 27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      {/* Isometric Magnifying Glass / Search */}
      <ellipse
        cx="36"
        cy="36"
        rx="14"
        ry="10"
        transform="rotate(-15 36 36)"
        stroke="#38BDF8"
        strokeWidth="3"
        fill="#E0F2FE"
        fillOpacity="0.75"
      />
      <circle cx="36" cy="35" r="5" fill="#7DD3FC" fillOpacity="0.5" />
      <path d="M46 42L57 53" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export function MeetingCalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Base shadow */}
      <path d="M14 28L34 16L54 28L34 40L14 28Z" fill="#0284C7" fillOpacity="0.22" />
      {/* Calendar body */}
      <path d="M16 26L34 15L52 26V38L34 49L16 38V26Z" fill="#0369A1" fillOpacity="0.35" />
      {/* Front white calendar sheet */}
      <path d="M18 24L34 14L50 24L34 34L18 24Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
      {/* Calendar header in sky blue */}
      <path d="M18 24L34 14L50 24L46 26.5L34 19L22 26.5L18 24Z" fill="#38BDF8" />
      {/* Binder rings */}
      <rect x="25" y="14" width="2.5" height="5" rx="1" fill="#0284C7" />
      <rect x="33" y="9" width="2.5" height="5" rx="1" fill="#0284C7" />
      <rect x="41" y="14" width="2.5" height="5" rx="1" fill="#0284C7" />
      {/* Schedule grid dots */}
      <circle cx="26" cy="27" r="1.5" fill="#7DD3FC" />
      <circle cx="34" cy="22" r="1.5" fill="#7DD3FC" />
      <circle cx="42" cy="27" r="1.5" fill="#7DD3FC" />
      <circle cx="26" cy="33" r="1.5" fill="#7DD3FC" />
      <circle cx="34" cy="28" r="2" fill="#0284C7" />
      <circle cx="42" cy="33" r="1.5" fill="#7DD3FC" />
      {/* Time schedule badge */}
      <circle cx="46" cy="42" r="10" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
      <path d="M46 36V42L50 44" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ScopeCollaborationIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Base shadow */}
      <path d="M14 28L34 16L54 28L34 40L14 28Z" fill="#38BDF8" fillOpacity="0.22" />
      {/* Left arm / sleeve */}
      <path d="M14 34L26 26L31 29L19 38L14 34Z" fill="#0284C7" />
      <path d="M19 38L31 29L34 32L22 41L19 38Z" fill="#0369A1" />
      {/* Right arm / sleeve */}
      <path d="M54 34L42 26L37 29L49 38L54 34Z" fill="#38BDF8" />
      <path d="M49 38L37 29L34 32L46 41L49 38Z" fill="#0284C7" />
      {/* Clasped hands in crisp white */}
      <ellipse cx="34" cy="31" rx="8" ry="5.5" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
      <path d="M30 30L34 33L38 30" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      {/* Scope / alignment connection node */}
      <circle cx="34" cy="18" r="5" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
      <path d="M34 23V27" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2" />
    </svg>
  );
}
