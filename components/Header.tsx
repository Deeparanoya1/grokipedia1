
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-grok-dark-card/50 dark:hover:bg-grok-light-bg/10";
  const activeLinkClasses = "bg-grok-dark-card/50 dark:bg-grok-light-bg/10 text-grok-accent";

  return (
    <header className="sticky top-0 z-50 bg-grok-light-bg/80 dark:bg-grok-bg/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-700/50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-grok-accent tracking-wider">
              $GROKIPEDIA
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`} end>
              Home
            </NavLink>
            <NavLink to="/articles" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
              Articles
            </NavLink>
            <NavLink to="/token" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}>
              $GROKI Token
            </NavLink>
            <ThemeToggle />
          </div>
          <div className="md:hidden flex items-center">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-4 inline-flex items-center justify-center p-2 rounded-md text-grok-text hover:bg-gray-700 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <NavLink to="/" className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)} end>
              Home
            </NavLink>
            <NavLink to="/articles" className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>
              Articles
            </NavLink>
            <NavLink to="/token" className={({ isActive }) => `${navLinkClasses} w-full text-center ${isActive ? activeLinkClasses : ''}`} onClick={() => setIsMenuOpen(false)}>
              $GROKI Token
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
