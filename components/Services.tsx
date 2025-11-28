import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 md:py-48 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24">
          <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">Capabilities</span>
          <h2 className="font-serif text-4xl md:text-5xl text-silver">
            Strategic<br/>Intervention
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
               <div className="w-12 h-12 flex items-center justify-center border border-white/10 mb-8 group-hover:border-gold transition-colors duration-500">
                  <service.icon className="text-silver group-hover:text-gold transition-colors" strokeWidth={1} size={20} />
               </div>
               
               <h3 className="text-xl font-serif text-silver mb-4 group-hover:text-gold transition-colors duration-300">
                 {service.title}
               </h3>
               <p className="text-gray text-sm leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                 {service.description}
               </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;