import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
  return (
    <section className="py-24 bg-primary/80 backdrop-blur-xl border-t border-accent/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center md:text-left p-6 border border-accent/10 bg-white/[0.02] hover:bg-white/[0.05] backdrop-blur-sm transition-all hover:border-accent/40 hover:shadow-[0_0_20px_rgba(212,175,55,0.05)] rounded-sm"
            >
              <div className="mb-4 inline-flex p-3 bg-secondary/80 rounded-none border border-accent/20">
                 <item.icon className="text-accent drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" size={24} strokeWidth={1} />
              </div>
              
              <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">
                {item.title}
              </h4>
              <p className="text-sm text-neutral-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 pt-12 border-t border-accent/10 text-center">
            <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto">
              "Building systems that <span className="text-accent drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">outlive trends</span> and solve real-world problems."
            </h3>
        </div>
      </div>
    </section>
  );
};

export default Achievements;