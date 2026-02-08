import React, { useEffect, useState } from 'react';
import { List, ChevronDown, ChevronUp } from 'lucide-react';

interface TOCProps {
  items: { id: string; label: string }[];
}

const TableOfContents: React.FC<TOCProps> = ({ items }) => {
  const [activeId, setActiveId] = useState<string>('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -60% 0px' }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileOpen(false);
    }
  };

  return (
    <nav aria-label="Table of Contents" className="mb-8 lg:mb-0">
      {/* Mobile View: Collapsible Dropdown */}
      <div className="lg:hidden border border-black/10 rounded-sm overflow-hidden bg-white shadow-sm">
        <button 
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-full flex items-center justify-between p-4 bg-gray-50 font-bold text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors"
        >
          <span className="flex items-center gap-2">
            <List size={14} className="text-gal-pink" /> In this article
          </span>
          {isMobileOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {isMobileOpen && (
          <ul className="bg-white border-t border-gray-100">
            {items.map((item) => (
              <li key={item.id} className="border-b border-gray-50 last:border-0">
                <a 
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`block px-4 py-3 text-sm font-serif ${activeId === item.id ? 'text-gal-pink font-bold bg-pink-50/50' : 'text-gray-600'}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Desktop View: Vertical List */}
      <div className="hidden lg:block">
        <h4 className="font-bold text-xs uppercase tracking-widest mb-6 flex items-center gap-2 text-gray-400 border-b border-gray-100 pb-2">
          <List size={14} /> Contents
        </h4>
        <ul className="space-y-1 relative border-l border-gray-200 ml-1">
          {items.map((item) => (
            <li key={item.id} className="relative">
               <a 
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`
                  block pl-4 py-2 text-xs transition-all duration-300 border-l-2 -ml-[1px] leading-relaxed
                  ${activeId === item.id 
                    ? 'border-gal-pink text-gal-pink font-bold translate-x-1' 
                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                  }
                `}
               >
                 {item.label}
               </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default TableOfContents;