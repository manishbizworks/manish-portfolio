import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-rich-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4">
             <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">Milestones</span>
             <h2 className="font-serif text-4xl text-silver mb-8">Curriculum<br/>Vitae</h2>
          </div>

          <div className="md:col-span-8">
             {EXPERIENCE.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="group py-12 border-t border-white/10 hover:border-gold/50 transition-colors duration-500"
                >
                   <div className="grid md:grid-cols-2 gap-6">
                      <div>
                         <span className="block text-gold text-xs font-bold uppercase tracking-widest mb-2">{item.period}</span>
                         <h3 className="text-2xl font-serif text-silver group-hover:text-gold transition-colors duration-300">{item.company}</h3>
                         <span className="text-sm text-gray mt-1 block font-alt italic">{item.role}</span>
                      </div>
                      <div>
                         <p className="text-gray text-sm leading-loose">
                           {item.description}
                         </p>
                      </div>
                   </div>
                </motion.div>
             ))}
             <div className="border-t border-white/10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;