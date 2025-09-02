
import React from 'react';

export const ChefHatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M12 2C7.03 2 3 6.03 3 11c0 2.48 1.01 4.73 2.64 6.36A9.01 9.01 0 0 1 12 21a9.01 9.01 0 0 1 6.36-3.64C19.99 15.73 21 13.48 21 11c0-4.97-4.03-9-9-9z" />
    <path d="M12 2v6" />
    <path d="M12 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <path d="M12 21v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2" />
  </svg>
);
