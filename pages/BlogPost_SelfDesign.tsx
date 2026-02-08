import React from 'react';
import { ArrowLeft, Clock, Tag, Share2, Printer, ChevronRight, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import Accordion from '../components/Accordion';
import SEO from '../components/SEO';
import TableOfContents from '../components/TableOfContents';
import Citation from '../components/Citation';
import Definition from '../components/Definition';

const BlogPost_SelfDesign: React.FC = () => {
  const faqItems = [
    {
      question: "What is deco-den?",
      answer: "Deco-den refers to the decoration of mobile phones using rhinestones, stickers, charms, and other embellishments to personalize their appearance."
    },
    {
      question: "Were Self Design phones unique to gyaru culture?",
      answer: "While available broadly, Self Design phones were especially emphasized in gyaru magazines, where customization aligned closely with existing fashion practices."
    },
    {
      question: "Why was customization important in the late 2000s?",
      answer: "Customization allowed devices to adapt visually to changing outfits and trends, supporting personal expression within coordinated fashion systems."
    }
  ];

  const tocItems = [
    { id: "defining", label: "Defining \"Self Design\"" },
    { id: "covers", label: "Custom Covers as Fashion" },
    { id: "decoden", label: "Deco-Den & Layering" },
    { id: "identity", label: "Personalization as Identity" },
    { id: "integration", label: "Editorial Integration" },
    { id: "why-it-mattered", label: "Why It Mattered" }
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      <SEO 
        title="What Did “Self Design” Mean in Heisei-Era Mobile Phones?"
        description="From interchangeable covers to deco-den: How customization transformed phones into adaptable fashion surfaces in Heisei culture."
        image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop"
        url="https://galdatalabs.com/blog/self-design"
        type="article"
        publishedTime="2025-11-01T09:00:00Z"
        faqItems={faqItems}
      />

      {/* Progress Bar (Visual only) */}
      <div className="fixed top-20 left-0 w-full h-1 bg-gray-100 z-40">
        <div className="h-full bg-gal-pink w-[30%]"></div>
      </div>

      {/* Hero Header */}
      <div className="relative w-full h-[60vh] md:h-[70vh] bg-black overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop" 
          alt="Deco-den and Self Design Phones" 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-10">
          <div className="max-w-4xl mx-auto">
             <div className="flex items-center gap-3 mb-6">
                <span className="bg-gal-pink text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  Analysis
                </span>
                <span className="text-gray-300 text-xs font-mono uppercase tracking-widest">
                  Nov 2025 • Heisei Era
                </span>
             </div>
             <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
               What Did “Self Design” Mean in Heisei-Era Mobile Phones?
             </h1>
             <p className="text-xl text-gray-300 font-serif italic max-w-2xl">
               From interchangeable covers to deco-den: How customization transformed phones into adaptable fashion surfaces.
             </p>
          </div>
        </div>
      </div>

      {/* Breadcrumb & Tools */}
      <div className="border-b border-gray-200 sticky top-20 bg-white/95 backdrop-blur z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
           <Link to="/blog" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gal-black flex items-center gap-2">
              <ArrowLeft size={14} /> Back to Journal
           </Link>
           <div className="flex gap-4">
              <button className="text-gray-400 hover:text-gal-black"><Share2 size={16} /></button>
              <button className="text-gray-400 hover:text-gal-black"><Printer size={16} /></button>
           </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Main Content Column */}
        <div className="lg:col-span-8">
           
           {/* Top Answer Block / Abstract */}
           <div className="bg-gal-gray border-l-4 border-gal-pink p-8 mb-8">
              <h3 className="font-bold text-xs uppercase tracking-widest text-gal-pink mb-4">Abstract</h3>
              <p className="font-serif text-lg leading-relaxed text-gray-800">
                <Definition term="Self Design" definition="A marketing term used by Japanese phone manufacturers (Panasonic, etc.) describing devices with interchangeable panels." /> in Heisei-era mobile phones referred to customization systems that allowed users to modify a phone’s exterior through interchangeable covers, decorative parts, and coordinated accessories. In late-2000s gyaru culture, this transformed phones into personal fashion objects, visually aligned with outfits and individual style rather than standardized devices.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>
           </div>

           {/* Mobile TOC */}
           <div className="lg:hidden mb-12">
              <TableOfContents items={tocItems} />
           </div>

           {/* Mobile Key Takeaways (Visible only on small screens) */}
           <div className="lg:hidden mb-12 bg-gray-50 p-6 border border-gray-200">
              <h3 className="font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Tag size={16} /> Key Takeaways
              </h3>
              <ul className="space-y-4">
                 <li className="text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-gal-pink mt-1">●</span>
                    Self Design enabled physical customization of flip phones through covers, charms, and decorative components.
                 </li>
                 <li className="text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-gal-pink mt-1">●</span>
                    Personalization aligned phones with gyaru fashion principles of coordination and individuality.
                 </li>
                 <li className="text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-gal-pink mt-1">●</span>
                    Magazines framed customized phones as extensions of personal style, not optional embellishments.
                 </li>
              </ul>
           </div>

           {/* Article Body */}
           <article className="prose prose-lg prose-stone max-w-none">
              
              <h2 id="defining" className="font-serif text-3xl mt-0 mb-6 text-black scroll-mt-32">Defining “Self Design” in Late-Heisei Mobile Culture</h2>
              <p>
                In the late 2000s, Japanese mobile phone manufacturers introduced systems that allowed users to alter the physical appearance of their devices. These systems were commonly referred to as “Self Design,” a term used to describe phones designed with interchangeable or customizable exterior elements. Rather than presenting phones as fixed objects, Self Design positioned them as adaptable surfaces.
              </p>
              <p>
                Within gyaru culture, this approach resonated strongly. Fashion <Definition term="coordination" definition="Matching items to create a unified look, often shortened to 'code' (Kōde)." /> already emphasized visible personalization through accessories, color selection, and decorative layering. Self Design extended this logic to mobile phones, enabling them to visually participate in the same styling system as clothing and jewelry.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>

              <h2 id="covers" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Custom Covers as Fashion Components</h2>
              <p>
                Custom covers were a central feature of Self Design phones. Users could replace exterior panels to match different outfits, moods, or seasons. Magazine features documented these covers as deliberate styling choices, often shown alongside specific coordinates rather than as neutral product options.
              </p>
              <p>
                Color and finish were especially important. Covers appeared in pastel tones, high-gloss finishes, or textured surfaces that echoed fabrics worn in the outfit. The ability to swap covers allowed a single phone model to visually adapt without being replaced, reinforcing its role as a fashion component rather than a static device.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>

              <div className="my-12 p-8 bg-black text-white not-prose">
                  <h4 className="font-mono text-xs text-gal-pink uppercase tracking-widest mb-4">Cultural Context</h4>
                  <p className="font-serif text-xl italic">
                    "Decoration was not treated as excessive; instead, it signaled effort, attentiveness, and participation in shared visual norms."
                  </p>
              </div>

              <h2 id="decoden" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Deco-Den and Decorative Layering</h2>
              <p>
                Beyond official covers, phones were frequently decorated through additional adornments. This practice, often referred to as <Definition term="deco-den" definition="Short for 'decoration denwa' (phone). The art of encrusting mobile phones with crystals, charms, and 3D parts." pronunciation="De-co-den" />, involved applying rhinestones, stickers, charms, and straps to the phone’s exterior. These elements increased visual density and made the phone immediately recognizable as personal property.
              </p>
              <p>
                In gyaru styling, decorative layering was already normalized through accessories such as hair ornaments, jewelry, and bags. Deco-den applied the same principle to phones. Decoration was not treated as excessive; instead, it signaled effort, attentiveness, and participation in shared visual norms.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>

              <h2 id="identity" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Personalization as Visual Identity</h2>
              <p>
                Self Design supported the idea that a phone could function as an extension of personal identity. Because phones were frequently held, displayed, or photographed, their appearance contributed to overall presentation. A customized phone communicated alignment with current trends and individual taste without requiring verbal explanation.
              </p>
              <p>
                Magazines reinforced this interpretation by pairing customized phones with named style archetypes. The phone’s appearance was expected to reinforce the intended fashion category, whether casual, sweet, or more mature. In this context, personalization was not random but guided by recognizable styling rules.
              </p>

              <h2 id="integration" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Integration Into Fashion Editorials</h2>
              <p>
                In <em>Cawaii!</em> spreads from 2009, Self Design phones were integrated directly into fashion editorials. Editorial text referenced customization options alongside clothing credits, and images showed phones positioned as part of the coordinate. This placement visually confirmed that customization was a styling decision, not a technical feature.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>
              <p>
                By embedding Self Design within fashion pages rather than technology sections, magazines framed personalization as culturally relevant to style-conscious readers. The phone’s adaptability became part of its appeal, aligning consumer electronics with fashion cycles and aesthetic change.
              </p>

              <h2 id="why-it-mattered" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Why Self Design Mattered in Heisei Gyaru Culture</h2>
              <p>
                Self Design mattered because it allowed consistency between personal presentation and everyday technology. In gyaru culture, coordination extended beyond clothing to all visible objects carried in public. A customizable phone reduced visual friction by ensuring that technology did not disrupt the intended look.
              </p>
              <p>
                This approach reflects a broader Heisei-era understanding of consumer goods as expressive surfaces. Phones were not valued solely for function but for their capacity to visually integrate into daily life. Self Design offered a structured way to achieve that integration.
              </p>

           </article>

           {/* References Section */}
           <div className="mt-16 border-t border-black pt-12">
                <h3 className="font-bold text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Printer size={16} /> References & Primary Sources
                </h3>
                <div className="flex flex-col sm:flex-row gap-6 items-start bg-gray-50 p-6 border border-gray-100">
                    <div className="w-20 sm:w-24 shrink-0 border border-gray-200 shadow-sm">
                        <img src="https://archive.org/services/img/cawaii-2009-01/full/pct:200/0/default.jpg" alt="Cawaii! January 2009 Cover" className="w-full h-auto" />
                    </div>
                    <div className="text-sm space-y-4 flex-1">
                        <div className="flex gap-3 items-start">
                            <span className="font-bold text-gal-pink text-xs pt-0.5">[1]</span>
                            <p className="text-gray-600 leading-relaxed"><em>Cawaii! Magazine</em> (January 2009). Shufunotomo Co., Ltd. Tokyo, Japan.</p>
                        </div>
                        
                        {/* GalScan Attribution Block */}
                        <div className="mt-6 pt-6 border-t border-dashed border-gray-200">
                           <div className="bg-gal-pink/5 border border-gal-pink p-4 flex flex-col gap-2 transition-colors hover:bg-gal-pink/10">
                               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gal-pink mb-1">
                                  <Database size={12} /> Powered by GyaruScan
                               </div>
                               <p className="text-xs text-gray-700 leading-relaxed">
                                   This analysis was produced using <strong>GyaruScan</strong>, our AI engine designed to translate and decode Japanese fashion magazines. Don't just look at the pictures—understand the culture.
                               </p>
                               <Link to="/gyaruscan" className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest hover:text-gal-pink transition-colors mt-2">
                                   Try the Engine <ChevronRight size={12} />
                               </Link>
                           </div>
                        </div>
                    </div>
                </div>
           </div>

           {/* FAQ Section */}
           <div className="mt-12 pt-12 border-t border-black">
              <h3 className="font-bold text-sm uppercase tracking-widest mb-8">Frequently Asked Questions</h3>
              <Accordion items={faqItems} />
           </div>

        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-4 relative">
           <div className="sticky top-40 space-y-12">
              
              {/* Table of Contents (Desktop) */}
              <div className="hidden lg:block">
                 <TableOfContents items={tocItems} />
              </div>

              {/* Key Takeaways Module */}
              <div className="bg-white border border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hidden lg:block">
                  <h3 className="font-bold text-xs uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-gray-100 pb-2">
                     <Tag size={14} /> Key Takeaways
                  </h3>
                  <ul className="space-y-6">
                     <li className="text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-gal-pink mt-1 font-bold">01</span>
                        <span>Self Design enabled physical customization of flip phones through covers, charms, and decorative components.</span>
                     </li>
                     <li className="text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-gal-pink mt-1 font-bold">02</span>
                        <span>Personalization aligned phones with gyaru fashion principles of coordination and individuality.</span>
                     </li>
                     <li className="text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-gal-pink mt-1 font-bold">03</span>
                        <span>Magazines framed customized phones as extensions of personal style, not optional embellishments.</span>
                     </li>
                  </ul>
              </div>

              {/* Data Module Ref */}
              <div className="bg-gray-50 border border-gray-200 p-6">
                 <span className="text-[10px] font-bold uppercase text-gray-400 block mb-2">Related Module</span>
                 <h4 className="font-serif text-xl mb-2">Cultural Analysis</h4>
                 <p className="text-xs text-gray-600 mb-4">
                    This article belongs to the Cultural Analysis module, focusing on the sociology of gyaru artifacts.
                 </p>
                 <Link to="/blog">
                    <button className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-gal-pink transition-colors">
                        Explore Module <ChevronRight size={12} />
                    </button>
                 </Link>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default BlogPost_SelfDesign;