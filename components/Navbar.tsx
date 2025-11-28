import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 ease-luxury ${
          scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="hero" smooth={true} duration={1000} className="cursor-none group">
            <span className="font-serif text-xl md:text-2xl tracking-luxury text-silver group-hover:text-gold transition-colors duration-500">
              MK<span className="text-gold">.</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                smooth={true}
                duration={1200}
                className="relative text-xs font-medium uppercase tracking-widest text-silver/70 hover:text-white transition-colors duration-500 cursor-none group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
          
           {/* Mobile Toggle */}
           <div className="md:hidden z-50">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-silver hover:text-gold transition-colors focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center"
           >
              <div className="flex flex-col space-y-8 text-center">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  smooth={true}
                  duration={1000}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-3xl text-silver hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;