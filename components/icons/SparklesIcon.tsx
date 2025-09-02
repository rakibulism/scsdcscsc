
import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.93 2.05 12 7l2.07-4.95" />
    <path d="M2.05 9.93 7 12l-4.95 2.07" />
    <path d="m14.07 21.95 2.07-4.95 4.95-2.07-4.95-2.07-2.07-4.95" />
     <path d="M17 3h4" />
    <path d="M3 17h4" />
    <path d="M12 3v4" />
    <path d="M3 12h4" />
  </svg>
);
