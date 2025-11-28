import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
         <div className="mb-8">
           <span className="font-serif text-2xl text-silver">MK<span className="text-gold">.</span></span>
         </div>
         <div className="flex justify-center space-x-8 mb-12">
            {['LinkedIn', 'Instagram', 'Email'].map(link => (
               <a key={link} href="#" className="text-xs uppercase tracking-widest text-gray hover:text-gold transition-colors">
                 {link}
               </a>
            ))}
         </div>
         <p className="text-[10px] text-gray/40 uppercase tracking-widest">
           &copy; 2025 Manish Konda. Crafted with Precision.
         </p>
      </div>
    </footer>
  );
};

export default Footer;