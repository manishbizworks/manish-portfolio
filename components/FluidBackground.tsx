import React from 'react';

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-primary">
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 z-[5] bg-noise opacity-20 mix-blend-overlay"></div>
      
      {/* Liquid Orbs */}
      <div className="absolute inset-0 filter blur-[80px] opacity-60">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-accent/10 rounded-full mix-blend-screen animate-[float_20s_ease-in-out_infinite]"
        ></div>
        
        <div 
          className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-accent-dark/10 rounded-full mix-blend-screen animate-[float-reverse_25s_ease-in-out_infinite]"
        ></div>
        
        <div 
          className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-accent/5 rounded-full mix-blend-screen animate-[float_30s_ease-in-out_infinite]"
        ></div>

        <div 
          className="absolute bottom-[10%] right-[30%] w-[30vw] h-[30vw] bg-[#333]/30 rounded-full mix-blend-overlay animate-[float-reverse_22s_ease-in-out_infinite]"
        ></div>
      </div>
      
      {/* Overlay Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-primary/80 z-[2]"></div>
    </div>
  );
};

export default FluidBackground;