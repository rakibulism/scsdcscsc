
import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface BottomNavBarProps {
  onInspireMe: () => void;
  isLoading: boolean;
}

const NavButton: React.FC<{
  onClick?: () => void;
  disabled?: boolean;
  isActive?: boolean;
  children: React.ReactNode;
  ariaLabel: string;
}> = ({ onClick, disabled, isActive, children, ariaLabel }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel}
    className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500 dark:focus-visible:ring-offset-gray-800 ${
      isActive
        ? 'bg-orange-500 text-white shadow-md'
        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    {children}
  </button>
);


const BottomNavBar: React.FC<BottomNavBarProps> = ({ onInspireMe, isLoading }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-full shadow-lg border border-gray-200 dark:border-gray-700">
        <NavButton onClick={scrollToTop} isActive ariaLabel="Go to recipe generator">
          <HomeIcon className="w-5 h-5" />
          <span className="text-sm font-semibold hidden sm:inline">Generator</span>
        </NavButton>
        <NavButton onClick={onInspireMe} disabled={isLoading} ariaLabel="Get recipe inspiration">
          <SparklesIcon className="w-5 h-5" />
          <span className="text-sm font-semibold hidden sm:inline">Inspire Me</span>
        </NavButton>
      </div>
    </nav>
  );
};

export default BottomNavBar;
