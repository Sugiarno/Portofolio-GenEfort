import React, { useState, RefObject } from 'react';
import { HoverButton } from './ui/hover-button';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';

interface HeaderProps {
  refs: {
    portfolioRef: RefObject<HTMLDivElement>;
    aboutRef: RefObject<HTMLDivElement>;
    experienceRef: RefObject<HTMLDivElement>;
    contactRef: RefObject<HTMLDivElement>;
    commentsRef: RefObject<HTMLDivElement>;
  };
}

const Header: React.FC<HeaderProps> = ({ refs }) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToRef = (ref: RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollAndClose = (ref: RefObject<HTMLDivElement>) => {
    scrollToRef(ref);
    setIsOpen(false);
  };

  const navItems = [
    { label: 'Portfolio', ref: refs.portfolioRef },
    { label: 'About', ref: refs.aboutRef },
    { label: 'Experience', ref: refs.experienceRef },
    { label: 'Contact', ref: refs.contactRef },
    { label: 'Comments', ref: refs.commentsRef },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 bg-gray-900/80 backdrop-blur-lg shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end md:justify-center h-20">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <HoverButton key={item.label} onClick={() => scrollToRef(item.ref)}>
                {item.label}
              </HoverButton>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-md shadow-xl"
          >
            <nav className="flex flex-col items-center space-y-4 py-6">
              {navItems.map((item) => (
                <HoverButton key={item.label} onClick={() => handleScrollAndClose(item.ref)}>
                  {item.label}
                </HoverButton>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;