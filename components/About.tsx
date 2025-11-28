
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 md:py-48 bg-black relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-32 items-start">
          
          {/* Left Column - Photo & Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
             {/* Profile Photo */}
             <div className="mb-12">
                <img 
                  src="/manish.jpg" 
                  alt="Manish Konda" 
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border border-white/10 grayscale hover:grayscale-0 transition-all duration-700 ease-luxury"
                />
             </div>

             <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-8">The Philosophy</span>
             <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-silver">
               Redefining <br/>
               <span className="text-gray italic font-alt">the future</span> of <br/>
               innovation.
             </h2>
          </motion.div>

          {/* Right Column - Detail */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="pt-4 md:pt-16"
          >
             <p className="text-lg md:text-xl text-gray font-light leading-relaxed mb-12">
               At the intersection of <span className="text-silver border-b border-gold/30 pb-1">Space Technology</span>, <span className="text-silver border-b border-gold/30 pb-1">Sustainable Energy</span>, and <span className="text-silver border-b border-gold/30 pb-1">High Finance</span> lies the opportunity for monumental change.
             </p>
             <p className="text-base text-gray/80 leading-relaxed mb-12 max-w-md">
               My work is driven by a singular obsession: to build systems that are not just efficient, but enduring. From NASA-backed research to industrial-scale renewable energy projects, quality and vision are non-negotiable.
             </p>

             <div className="flex gap-12 border-t border-white/10 pt-8">
                <div>
                   <span className="block text-3xl font-serif text-silver">07+</span>
                   <span className="text-xs uppercase tracking-widest text-gold mt-2 block">Years Trading</span>
                </div>
                <div>
                   <span className="block text-3xl font-serif text-silver">130<span className="text-base align-top">Cr</span></span>
                   <span className="text-xs uppercase tracking-widest text-gold mt-2 block">Project Value</span>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
