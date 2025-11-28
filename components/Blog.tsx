import React from 'react';
import { motion } from 'framer-motion';
import { BLOG_POSTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-secondary/80 backdrop-blur-xl border-t border-accent/10">
      <div className="container mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-accent font-bold text-xs tracking-widest uppercase mb-4 block drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]">06 — Insights</span>
            <h2 className="text-4xl font-bold text-neutral tracking-tight">THOUGHT LEADERSHIP</h2>
          </div>
          <button className="hidden md:flex text-white text-xs font-bold uppercase tracking-widest items-center gap-2 hover:text-accent transition-colors mt-4 md:mt-0">
             View Archive <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group cursor-pointer border-t border-accent/10 pt-6 hover:border-accent transition-colors duration-300"
            >
               <div className="flex items-center justify-between mb-3 text-[10px] font-mono uppercase tracking-wider text-neutral-light/70 group-hover:text-accent/80 transition-colors">
                 <span>{post.category}</span>
                 <span>{post.readTime}</span>
               </div>
               
               <h3 className="text-lg font-bold text-white mb-4 leading-snug group-hover:text-accent transition-colors">
                 {post.title}
               </h3>
               
               <div className="text-xs font-bold text-accent flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_5px_rgba(212,175,55,0.4)]">
                 Read <ArrowRight size={12} />
               </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;