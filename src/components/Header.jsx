
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="sticky top-0 z-50 bg-charcoal-dark border-b border-charcoal-light/10">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-orange-accent hover:text-orange-accent/80 transition-colors">
            Angkurn
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-warm-white/80 hover:text-warm-white transition-colors">
              Home
            </Link>
            <span className="text-warm-white/40">·</span>
            <Link to="/the-brain-garden" className="text-warm-white/80 hover:text-warm-white transition-colors">
              The Brain Garden
            </Link>
            <span className="text-warm-white/40">·</span>
            <Link to="/about" className="text-warm-white/80 hover:text-warm-white transition-colors">
              About
            </Link>
          </div>

          {/* CTA Button - Desktop */}
          <Link 
            to="/about"
            className="hidden md:block bg-orange-accent text-charcoal-dark px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Let's Build Logic
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-warm-white hover:text-orange-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-4 pt-6 pb-4">
                <Link 
                  to="/" 
                  className="text-warm-white/80 hover:text-warm-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to="/the-brain-garden" 
                  className="text-warm-white/80 hover:text-warm-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  The Brain Garden
                </Link>
                <Link 
                  to="/about" 
                  className="text-warm-white/80 hover:text-warm-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  to="/about"
                  className="bg-orange-accent text-charcoal-dark px-6 py-3 rounded-full font-semibold text-center hover:scale-105 hover:shadow-lg transition-all duration-300 mt-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Let's Build Logic
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
