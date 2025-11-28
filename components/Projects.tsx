import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 md:py-48 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-24 md:mb-32">
           <motion.span 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-gold text-xs tracking-[0.2em] uppercase block mb-6"
           >
             Selected Works
           </motion.span>
           <motion.h2 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="font-serif text-5xl md:text-6xl text-silver"
           >
             Featured Work
           </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-24 md:gap-y-32">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-none"
            >
               {/* Image Container */}
               <div className="relative aspect-[4/5] overflow-hidden mb-8 border border-white/5 group-hover:border-gold/50 transition-colors duration-700">
                  <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-700"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.2s] ease-luxury transform scale-100 group-hover:scale-105"
                  />
                  
                  {/* Minimal Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0,2).map(tag => (
                          <span key={tag} className="text-[10px] uppercase tracking-widest text-black bg-gold px-3 py-1 font-bold">
                            {tag}
                          </span>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Typography */}
               <div className="flex flex-col items-start">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2">0{index + 1}</span>
                  <h3 className="text-3xl font-serif text-silver mb-3 group-hover:text-gold transition-colors duration-500">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray max-w-sm leading-relaxed">
                    {project.description}
                  </p>
               </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <a href="#" className="inline-block border-b border-gold text-gold text-sm uppercase tracking-widest pb-1 hover:text-white hover:border-white transition-colors duration-300">
            View All Ventures
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;