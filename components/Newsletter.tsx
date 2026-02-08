import React from 'react';
import Button from './Button';

interface NewsletterProps {
  variant?: 'default' | 'compact';
}

const Newsletter: React.FC<NewsletterProps> = ({ variant = 'default' }) => {
  if (variant === 'compact') {
    return (
      <div className="bg-gray-50 p-6 border border-gray-100">
        <h3 className="font-serif text-xl mb-2">Gal Data Press</h3>
        <p className="text-xs text-gray-500 mb-4">Bi-weekly cultural insights.</p>
        <div className="flex flex-col gap-2">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-white border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-gal-black"
          />
          <Button variant="primary" className="w-full py-2 text-xs">Subscribe</Button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-24 px-6 md:px-12 bg-gal-gray relative">
      <div className="max-w-4xl mx-auto bg-white border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black">
            <h3 className="font-serif text-3xl mb-4">GAL DATA PRESS</h3>
            <p className="text-sm font-bold tracking-widest uppercase mb-6 text-gal-pink">
              Bi-weekly Cultural Insights
            </p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-black rounded-full mr-3"></span>
                Cultural research updates
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-black rounded-full mr-3"></span>
                New scan highlights
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-black rounded-full mr-3"></span>
                Behind-the-scenes methodology
              </li>
              <li className="flex items-center font-bold text-gal-black">
                <span className="w-1.5 h-1.5 bg-gal-pink rounded-full mr-3"></span>
                +4 free scans/month for subscribers
              </li>
            </ul>
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center bg-gray-50">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white border border-black px-4 py-3 text-sm focus:outline-none focus:border-gal-pink mb-4"
            />
            <Button variant="primary" fullWidth>
              Subscribe
            </Button>
            <p className="text-[10px] text-gray-400 mt-4 text-center uppercase tracking-widest">
              No spam, unsubscribe anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;