import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-rich-black border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-24">
           <span className="text-gold text-xs tracking-[0.2em] uppercase block mb-6">Inquiries</span>
           <h2 className="font-serif text-5xl md:text-7xl text-silver mb-8">
             Initiate<br/>Dialogue.
           </h2>
           <p className="text-gray text-lg font-light">
             For investment opportunities, partnerships, or consultation.
           </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form className="space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="relative">
                <input
                  type="text"
                  placeholder="NAME"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-silver text-sm tracking-widest focus:outline-none focus:border-gold transition-colors placeholder-gray/50 font-sans uppercase"
                />
              </div>
              <div className="relative">
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-silver text-sm tracking-widest focus:outline-none focus:border-gold transition-colors placeholder-gray/50 font-sans uppercase"
                />
              </div>
            </div>
            
            <div className="relative">
              <textarea
                rows={1}
                placeholder="SUBJECT"
                className="w-full bg-transparent border-b border-white/20 py-4 text-silver text-sm tracking-widest focus:outline-none focus:border-gold transition-colors placeholder-gray/50 resize-none font-sans uppercase"
              />
            </div>
            
            <div className="text-center pt-8">
              <button
                type="submit"
                className="group relative px-12 py-5 border border-gold bg-transparent overflow-hidden inline-block"
              >
                 <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-gold group-hover:text-black transition-colors duration-300">
                    Send Message
                 </span>
                 <div className="absolute inset-0 bg-gold transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-luxury"></div>
              </button>
            </div>
          </form>

          <div className="mt-24 text-center">
             <a href="mailto:manishbizworks@gmail.com" className="text-gray hover:text-gold transition-colors text-sm tracking-widest uppercase">
               manishbizworks@gmail.com
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;