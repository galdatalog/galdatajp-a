import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface DefinitionProps {
  term: string; // The word to display
  definition: string; // The explanation
  pronunciation?: string; // Optional: e.g. "Gya-ru"
}

const Definition: React.FC<DefinitionProps> = ({ term, definition, pronunciation }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span 
      className="relative inline-block group"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onClick={() => setIsVisible(!isVisible)} // For mobile tap interaction
    >
      <dfn 
        className="not-italic font-medium cursor-help border-b-[1.5px] border-dotted border-gal-pink decoration-gal-pink hover:bg-gal-pink/10 hover:border-solid transition-all"
        aria-label={definition}
      >
        {term}
      </dfn>

      {isVisible && (
        <span 
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white border border-black shadow-[4px_4px_0px_0px_rgba(255,20,147,1)] p-4 z-50 animate-fade-in text-left cursor-auto"
            role="tooltip"
        >
            <span className="flex justify-between items-center mb-2 border-b border-gray-100 pb-2">
                <span className="flex items-center gap-1">
                    <Sparkles size={10} className="text-gal-pink" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Cultural Entity</span>
                </span>
                {pronunciation && (
                    <span className="text-[9px] font-mono text-gray-400">/{pronunciation}/</span>
                )}
            </span>
            
            <span className="block font-serif text-base font-bold mb-1 text-black capitalize">{term}</span>
            <span className="block text-xs leading-relaxed text-gray-600 font-sans font-normal">
                {definition}
            </span>
            
            {/* Stylized Arrow */}
            <span className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-black"></span>
            <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-white"></span>
        </span>
      )}
    </span>
  );
};

export default Definition;