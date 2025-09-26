import React from 'react';
import Logo from './Logo';

interface HeaderProps {
    onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="text-center relative">
      <Logo className="h-16 w-16 text-brand-blue mb-4 mx-auto" />
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
        AI Profile Monitoring Dashboard
      </h1>
      <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
        Add social media profiles to your dashboard to monitor their authenticity with simulated real-time updates from our AI.
      </p>
      {onLogout && (
          <button
            onClick={onLogout}
            className="absolute top-0 right-0 mt-2 mr-2 px-4 py-2 border border-brand-gray text-sm font-medium rounded-md text-gray-300 hover:bg-brand-light-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-blue transition-colors duration-300"
            >
            Logout
          </button>
      )}
    </header>
  );
};

export default Header;
