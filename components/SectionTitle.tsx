import React from 'react';

interface SectionTitleProps {
  english: string;
  japanese?: string;
  centered?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ english, japanese, centered = true }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {japanese && (
        <span className="block text-xs font-bold tracking-widest text-gray-500 mb-2">
          {japanese}
        </span>
      )}
      <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide text-gal-black">
        {english}
      </h2>
      <div className={`h-px w-24 bg-gal-black mt-6 ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionTitle;