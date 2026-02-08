import React, { useState, useRef, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

interface CitationProps {
  index: number;
  source: string;
}

const Citation: React.FC<CitationProps> = ({ index, source }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    const handleEsc = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setIsOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <span ref={ref} className="relative inline-block leading-none z-10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          relative -top-[0.5em] text-[10px] font-bold text-gal-pink cursor-pointer hover:underline mx-0.5 select-none transition-colors
          ${isOpen ? 'text-black underline' : ''}
        `}
        aria-label={`View citation ${index}`}
        aria-expanded={isOpen}
      >
        [{index}]
      </button>

      {isOpen && (
        <div 
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 md:w-72 bg-white border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50 p-4 text-left animate-fade-in"
            role="tooltip"
        >
           <div className="flex justify-between items-center mb-2 border-b border-gray-100 pb-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1">
                    <BookOpen size={10} /> Primary Source [{index}]
                </span>
                <span className="text-[9px] font-mono text-gal-pink font-bold">VERIFIED</span>
           </div>
           <p className="text-xs font-serif leading-relaxed text-black">
             {source}
           </p>
           {/* Stylized Arrow */}
           <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-black"></div>
           <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-white"></div>
        </div>
      )}
    </span>
  );
};

export default Citation;