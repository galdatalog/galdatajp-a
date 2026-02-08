import React, { useEffect, useState, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over interactive elements
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-hover-trigger');
        
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <style>
        {`
          body { cursor: none; }
          a, button { cursor: none; }
        `}
      </style>
      <div 
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference transition-all duration-300 ease-out -translate-x-1/2 -translate-y-1/2 will-change-transform`}
        style={{ left: -16, top: -16 }} // Offset to center the circle on the pointer
      >
        <div 
          className={`
            relative flex items-center justify-center rounded-full bg-white transition-all duration-300
            ${isHovering ? 'w-20 h-20 opacity-80' : 'w-4 h-4 opacity-100'}
          `}
        >
           {/* Optional: Text inside cursor when hovering */}
           {isHovering && (
             <span className="text-[10px] text-black font-bold uppercase tracking-widest opacity-0 animate-[fadeIn_0.3s_ease-in_forwards]">
               View
             </span>
           )}
        </div>
      </div>
    </>
  );
};

export default CustomCursor;