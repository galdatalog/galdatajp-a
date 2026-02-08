import React, { useEffect, useRef } from 'react';

const FluidBackground: React.FC = () => {
  const interactiveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      tgX = event.clientX;
      tgY = event.clientY;
    };

    const animate = () => {
      // Smooth easing (lerp) for the mouse follower
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      
      if (interactiveRef.current) {
        // Move the interactive blob to follow cursor
        interactiveRef.current.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-white z-0 pointer-events-none">
      {/* 
         Fluid Gradient Container
         We use a high blur to merge the blobs into a seamless mesh gradient.
         mix-blend-multiply on a white background creates vibrant, subtractive color mixing.
      */}
      <div className="absolute inset-0 w-full h-full filter blur-[80px] opacity-70">
        
        {/* Blob 1: Hot Pink (#FF1493) - Top Left */}
        <div 
            className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-[#FF1493] rounded-full mix-blend-multiply opacity-60 animate-blob"
        ></div>
        
        {/* Blob 2: Purple (#9D4EDD) - Top Right */}
        <div 
            className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#9D4EDD] rounded-full mix-blend-multiply opacity-60 animate-blob"
            style={{ animationDelay: '2s' }}
        ></div>
        
        {/* Blob 3: Coral (#FF4757) - Bottom Center */}
        <div 
            className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-[#FF4757] rounded-full mix-blend-multiply opacity-60 animate-blob"
            style={{ animationDelay: '4s' }}
        ></div>
        
        {/* 
           Interactive Mouse Blob 
           A gradient of the brand colors that follows the mouse to create ripple effects.
        */}
        <div 
          ref={interactiveRef}
          className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-gradient-to-r from-[#FF1493] via-[#9D4EDD] to-[#FF4757] rounded-full mix-blend-multiply opacity-40 blur-2xl transition-transform duration-100 ease-out will-change-transform"
        ></div>
      </div>
      
      {/* Noise Texture Overlay for paper feel */}
      <div className="absolute inset-0 opacity-[0.08] bg-[url('https://www.transparenttextures.com/patterns/noise.png')] pointer-events-none"></div>
    </div>
  );
};

export default FluidBackground;