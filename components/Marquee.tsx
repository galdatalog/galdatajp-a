import React from 'react';

interface MarqueeProps {
  text?: string; // Optional simple text
  children?: React.ReactNode; // Optional complex content
  reverse?: boolean;
  className?: string;
  repeat?: number; // How many times to repeat content for smoothness
  duration?: string; // Animation duration (e.g. "20s")
}

const Marquee: React.FC<MarqueeProps> = ({ 
  text, 
  children, 
  reverse = false, 
  className = '',
  repeat = 2,
  duration = '25s'
}) => {
  const content = children || (
    <span className="mx-4 text-4xl md:text-6xl font-serif font-bold tracking-tight uppercase">
      {text} <span className="text-gal-pink mx-4">•</span>
    </span>
  );

  return (
    <div className={`overflow-hidden flex ${className}`}>
      {/* We need two identical sets of content for the seamless loop effect */}
      <div 
        className={`flex min-w-full shrink-0 items-center ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: duration }}
      >
        {[...Array(repeat)].map((_, i) => (
          <React.Fragment key={i}>
            {content}
          </React.Fragment>
        ))}
      </div>
      <div 
        className={`flex min-w-full shrink-0 items-center ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: duration }}
        aria-hidden="true"
      >
        {[...Array(repeat)].map((_, i) => (
          <React.Fragment key={i}>
            {content}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Marquee;