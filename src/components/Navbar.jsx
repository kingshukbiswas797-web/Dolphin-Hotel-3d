import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { siteConfig } from '../config/siteConfig';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = siteConfig.navigation?.links || [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const ctaText = siteConfig.navigation?.ctaText || 'Book Table';
  const ctaPath = siteConfig.navigation?.ctaPath || '/contact';

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
      {/* Left Brand / Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <Logo />
      </Link>

      {/* Center pill */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md border border-gold-500/30 rounded-none px-2 py-2 items-center gap-1 shadow-lg">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`px-4 py-1.5 rounded-none text-sm font-bold uppercase tracking-widest transition-colors ${
              location.pathname === link.path 
                ? 'bg-gold-500 text-black' 
                : 'text-gold-500/80 hover:bg-gold-500/20 hover:text-gold-500'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right CTA */}
      <Link 
        to={ctaPath}
        className="hidden md:block bg-gold-500 text-black text-sm font-bold uppercase tracking-widest px-6 py-2.5 rounded-none hover:bg-white hover:text-black transition-colors"
      >
        {ctaText}
      </Link>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-gold-500 z-50 relative p-1"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-black flex flex-col items-center justify-center gap-8 z-40 border-b-8 border-gold-500"
          >
            {links.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="text-gold-500 text-3xl font-display uppercase tracking-widest font-bold hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to={ctaPath}
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-gold-500 text-black text-lg font-bold uppercase tracking-widest px-8 py-3 rounded-none hover:bg-white transition-colors"
            >
              {ctaText}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
