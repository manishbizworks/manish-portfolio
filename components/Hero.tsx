import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="h-screen flex flex-col justify-center items-center relative overflow-hidden bg-black"
    >
      <div className="container mx-auto px-6 text-center z-10">
        
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="font-serif text-[12vw] md:text-[8vw] leading-[0.9] text-silver mix-blend-difference tracking-tight"
        >
          MANISH<br/>KONDA
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mt-12 text-gray text-sm md:text-base tracking-widest uppercase font-sans max-w-md mx-auto"
        >
          Visionary <span className="text-gold mx-2">•</span> Leader <span className="text-gold mx-2">•</span> Innovator
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 1.2 }}
           className="mt-16 md:mt-24"
        >
           <Link to="about" smooth={true} duration={1200}>
              <button className="group relative px-8 py-4 border border-gold/30 hover:border-gold transition-colors duration-500 overflow-hidden bg-transparent">
                 <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-silver group-hover:text-black transition-colors duration-300">
                    Discover
                 </span>
                 <div className="absolute inset-0 bg-gold transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-luxury"></div>
              </button>
           </Link>
        </motion.div>
      </div>

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-black to-black opacity-40 pointer-events-none"></div>
    </section>
  );
};

export default Hero;