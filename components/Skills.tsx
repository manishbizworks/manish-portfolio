import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 bg-secondary/80 backdrop-blur-xl border-t border-accent/10">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4">
             <span className="text-accent font-bold text-xs tracking-widest uppercase mb-4 block drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]">03 — Expertise</span>
             <h2 className="text-4xl font-bold text-neutral tracking-tight mb-6">CAPABILITIES</h2>
             <p className="text-neutral-light text-lg leading-relaxed max-w-xs">
               A blend of strategic vision and technical execution.
             </p>
          </div>

          <div className="md:col-span-8">
            <div className="grid md:grid-cols-2 gap-12">
              {categories.map((category, catIndex) => (
                <div key={category}>
                  <h3 className="text-white font-bold uppercase tracking-widest text-xs border-b border-accent/20 pb-4 mb-6">
                    {category}
                  </h3>
                  <ul className="space-y-4">
                    {SKILLS.filter(s => s.category === category).map((skill, index) => (
                      <motion.li 
                        key={skill.name}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="flex flex-col group"
                      >
                        <div className="flex justify-between items-baseline mb-2">
                          <span className="text-lg text-neutral-light font-medium group-hover:text-white transition-colors">{skill.name}</span>
                          <span className="text-xs font-mono text-accent">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-surface/50 h-[2px] overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="bg-accent h-[2px] shadow-[0_0_15px_rgba(212,175,55,0.8)] relative" 
                          >
                             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[4px] h-[4px] bg-white rounded-full shadow-[0_0_10px_white]"></div>
                          </motion.div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;