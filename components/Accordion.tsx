import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

interface AccordionProps {
  items: FAQItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto border-t border-black">
      {items.map((item, index) => (
        <div key={index} className="border-b border-black">
          <button
            onClick={() => toggle(index)}
            className="w-full py-6 flex items-center justify-between text-left group transition-colors"
            aria-expanded={openIndex === index}
          >
            <span className="font-serif text-lg md:text-xl pr-8 font-bold text-gal-black group-hover:text-gal-pink transition-colors">
              {item.question}
            </span>
            <span className="shrink-0 text-gal-black group-hover:text-gal-pink transition-colors">
              {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-gray-600 leading-relaxed font-medium">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;