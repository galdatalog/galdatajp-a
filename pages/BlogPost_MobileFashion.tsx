import React from 'react';
import { ArrowLeft, Clock, Tag, Share2, Printer, ChevronRight, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import Accordion from '../components/Accordion';
import SEO from '../components/SEO';
import TableOfContents from '../components/TableOfContents';
import Citation from '../components/Citation';
import Definition from '../components/Definition';

const BlogPost_MobileFashion: React.FC = () => {
  const faqItems = [
    {
      question: "Why did gyaru decorate their phones?",
      answer: "Decoration allowed phones to visually align with outfits and personal style. Customization supported individuality while maintaining coordination with clothing and accessories."
    },
    {
      question: "Were flip phones intentionally designed as fashion items?",
      answer: "Many models were marketed with color variations, finishes, and customization options that facilitated styling, particularly within youth fashion contexts documented by magazines."
    },
    {
      question: "Which brands dominated gyaru phone styling in 2009?",
      answer: "Phones associated with youth-focused branding and design flexibility appeared most frequently, especially those offering vivid colors, interchangeable parts, and lifestyle-oriented features."
    }
  ];

  const tocItems = [
    { id: "defining", label: "Defining Mobile Phone Fashion" },
    { id: "integration", label: "Integration in Coordinates" },
    { id: "color-matching", label: "Color, Texture, & Material" },
    { id: "customization", label: "Role of \"Self Design\"" },
    { id: "archetypes", label: "Styling Archetypes" },
    { id: "conclusion", label: "Why It Mattered" }
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      <SEO 
        title="What Was Mobile Phone Fashion in Heisei Gyaru Culture?"
        description="Mobile phone fashion in Heisei gyaru culture described the practice of styling flip phones as part of a complete outfit, coordinated by color, texture, and customization."
        image="https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=2000&auto=format&fit=crop"
        url="https://galdatalabs.com/blog/mobile-phone-fashion"
        type="article"
        publishedTime="2025-10-15T09:00:00Z"
        faqItems={faqItems}
      />

      {/* Progress Bar (Visual only) */}
      <div className="fixed top-20 left-0 w-full h-1 bg-gray-100 z-40">
        <div className="h-full bg-gal-pink w-[30%]"></div>
      </div>

      {/* Hero Header */}
      <div className="relative w-full h-[60vh] md:h-[70vh] bg-black overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=2000&auto=format&fit=crop" 
          alt="Heisei Era Flip Phone" 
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
                  Oct 2025 • Heisei Era
                </span>
             </div>
             <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
               What Was Mobile Phone Fashion in Heisei Gyaru Culture?
             </h1>
             <p className="text-xl text-gray-300 font-serif italic max-w-2xl">
               Styling the flip phone as a coordinated lifestyle object in the late 2000s.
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
                Mobile phone fashion in <Definition term="Heisei" definition="The Japanese era (1989-2019) characterized by the rise of distinct youth subcultures and street fashion movements." pronunciation="Hey-say" /> <Definition term="gyaru" definition="A Japanese fashion subculture associated with bleached hair, decorated nails, and dramatic makeup, peaking in the 1990s and 2000s." pronunciation="Gya-ru" /> culture described the practice of styling flip phones as part of a complete outfit. Late-2000s magazines such as <em>Cawaii!</em> presented phones as coordinated accessories, selected by color, texture, and customization to align with specific gyaru styles and everyday lifestyle scenarios.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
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
                    Flip phones were visually coordinated with outfits through color matching, materials, and decorative elements.
                 </li>
                 <li className="text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-gal-pink mt-1">●</span>
                    Fashion magazines framed phones as lifestyle accessories rather than neutral communication tools.
                 </li>
                 <li className="text-sm leading-relaxed flex items-start gap-3">
                    <span className="text-gal-pink mt-1">●</span>
                    Customization features allowed mobile devices to function as expressions of individual style within gyaru culture.
                 </li>
              </ul>
           </div>

           {/* Article Body */}
           <article className="prose prose-lg prose-stone max-w-none">
              
              <h2 id="defining" className="font-serif text-3xl mt-0 mb-6 text-black scroll-mt-32">Defining Mobile Phone Fashion in Late-2000s Japan</h2>
              <p>
                In the late Heisei period, youth fashion magazines documented a shift in how everyday technology was visually treated. Mobile phones, particularly flip phones, were no longer positioned solely as functional objects. Instead, they appeared as styled elements within full fashion <Definition term="coordinates" definition="From 'Code' (Kōde). A fully styled outfit including clothes, hair, makeup, and accessories matched by theme." />.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." /> This approach is visible in editorial layouts where phones are photographed alongside clothing, accessories, and hairstyles rather than isolated in product-only shots.
              </p>
              <p>
                Within gyaru culture, coordination was a foundational principle. Outfits were evaluated as complete visual systems, where color balance, texture, and mood were expected to align. Mobile phones entered this system as visible, handheld objects that needed to conform to the same styling logic as bags, jewelry, or outerwear. The term “mobile phone fashion” reflects this integration rather than a separate trend category.
              </p>

              <h2 id="integration" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">How Gyaru Magazines Integrated Phones Into Outfit Coordinates</h2>
              <p>
                Late-2000s issues of <em>Cawaii!</em> demonstrate how editorial design reinforced the fashion status of mobile phones. Phones were held prominently by models, positioned near the face or torso, and placed within the same visual hierarchy as clothing details. Callouts and captions connected specific phone models to the surrounding outfit rather than treating them as standalone products.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>
              <p>
                This integration was not incidental. Each phone was paired with a defined fashion mood and a named styling context, such as casual outings, dates, travel, or parties. By embedding phones directly into the coordinate, magazines established the expectation that a phone should visually belong to the outfit being worn.
              </p>

              <div className="my-12 p-8 bg-black text-white not-prose">
                  <h4 className="font-mono text-xs text-gal-pink uppercase tracking-widest mb-4">Archival Note</h4>
                  <p className="font-serif text-xl italic">
                    "Color coordination played a central role... Phones offered in carefully named colorways such as Frame White, Diamond Pink, Luxe Black, and Mist Blue were not presented neutrally."
                  </p>
              </div>

              <h2 id="color-matching" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Color, Texture, and Material Matching</h2>
              <p>
                Color coordination played a central role in mobile phone fashion. The scans show phones offered in carefully named colorways such as Frame White, Diamond Pink, Luxe Black, and Mist Blue. These colors were not presented neutrally. Instead, they were matched to clothing palettes already present in the outfit.
              </p>
              <p>
                Texture and material finish further supported this alignment. Rubberized coatings, glossy surfaces, and metallic accents were highlighted as tactile qualities that complemented fabrics like faux fur, knits, chiffon, or structured outerwear. The phone’s surface finish was treated as another texture within the overall coordinate, contributing to visual cohesion.<Citation index={1} source="Cawaii! Magazine (January 2009). Shufunotomo Co., Ltd." />
              </p>

              <h2 id="customization" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Customization and the Role of “Self Design”</h2>
              <p>
                Customization was a defining feature of mobile phone fashion in this period. The concept of “Self Design” allowed users to alter the exterior appearance of their phones through interchangeable covers, decorative parts, and coordinated accessories. This practice aligned with gyaru culture’s emphasis on personalization and visible individuality.
              </p>
              <p>
                Rather than presenting customization as optional embellishment, magazines framed it as an expected extension of styling. A phone’s appearance could be modified to match seasonal colors, current outfits, or evolving personal taste. This flexibility reinforced the idea that the phone was a fashion object capable of changing alongside clothing and accessories.
              </p>

              <h2 id="archetypes" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Archetype-Based Styling in Cawaii!</h2>
              <p>
                The scans organize mobile phone fashion through recognizable styling archetypes. Each archetype combines clothing, accessories, hairstyle, and phone choice into a coherent visual identity.
              </p>
              <ul className="list-none pl-0 space-y-6 not-prose my-8">
                 <li className="border-l-2 border-black pl-4">
                    <strong className="block text-sm uppercase tracking-widest mb-1">Fluffy Winter Glamour</strong>
                    <span className="text-gray-600">Emphasizes soft textures and light palettes, with phones selected to maintain a monochromatic or gentle contrast.</span>
                 </li>
                 <li className="border-l-2 border-black pl-4">
                    <strong className="block text-sm uppercase tracking-widest mb-1">Global / Otona Styling</strong>
                    <span className="text-gray-600">Incorporates structured garments, darker tones, and more restrained accessories, with phones chosen to reinforce a polished impression.</span>
                 </li>
                 <li className="border-l-2 border-black pl-4">
                    <strong className="block text-sm uppercase tracking-widest mb-1">Sweet / Princess</strong>
                    <span className="text-gray-600">Relies on pastel colors, layered accessories, and decorative elements, requiring phones that visually echo those cues.</span>
                 </li>
              </ul>
              <p>
                These archetypes demonstrate that phone selection followed the same rule-based approach as clothing coordination. The phone was expected to reinforce, not contradict, the intended style category.
              </p>

              <h2 id="why-it-mattered" className="font-serif text-3xl mt-12 mb-6 text-black scroll-mt-32">Why Mobile Phone Fashion Mattered</h2>
              <p>
                Mobile phone fashion mattered because visibility mattered. Flip phones were frequently handled, displayed, and photographed, making them unavoidable components of personal presentation. In a culture where coordination signaled attentiveness and social awareness, an unstyled phone could disrupt an otherwise cohesive look.
              </p>
              <p>
                By integrating phones into fashion systems, gyaru culture expanded the scope of styling beyond clothing alone. This approach reflected a broader understanding of appearance as something constructed through all visible objects carried or worn in public space.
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
                        <span>Flip phones were visually coordinated with outfits through color matching, materials, and decorative elements.</span>
                     </li>
                     <li className="text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-gal-pink mt-1 font-bold">02</span>
                        <span>Fashion magazines framed phones as lifestyle accessories rather than neutral communication tools.</span>
                     </li>
                     <li className="text-sm leading-relaxed flex items-start gap-3">
                        <span className="text-gal-pink mt-1 font-bold">03</span>
                        <span>Customization features allowed mobile devices to function as expressions of individual style within gyaru culture.</span>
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

export default BlogPost_MobileFashion;