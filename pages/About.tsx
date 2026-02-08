import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { useLanguage } from '../contexts/LanguageContext';
import { Database, X, BookOpen, Globe } from 'lucide-react';

const About: React.FC = () => {
  const { language } = useLanguage();

  const translations = {
    EN: {
      hero: {
        label: "About The Institution",
        title: "Cultural Research Infrastructure for Japanese Youth Media",
        desc: [
          "Gal Data Labs is an independent cultural research institution focused on the preservation, translation, and analysis of Japanese youth fashion and media.",
          "We develop infrastructure that enables long-term access to primary sources, with an emphasis on contextual accuracy, archival discipline, and cross-cultural legibility. Our work supports researchers, designers, writers, and institutions seeking to study youth culture through original materials rather than secondary interpretation.",
          "Gal Data Labs operates as a research layer — not a publication, not a trend platform, and not a fan archive."
        ]
      },
      context: {
        title: "Research Context",
        body: [
          "Japanese youth fashion media has historically circulated within closed language and distribution systems. While globally influential, much of this material remains inaccessible outside Japan, fragmented across private collections, expired publications, and untranslated archives.",
          "As a result, international understanding of these cultures often relies on partial references, visual fragments, or retrospective commentary rather than primary documentation.",
          "Gal Data Labs responds to this structural gap by building systems that preserve source material and make it usable for research without stripping cultural context."
        ]
      },
      whatWeDo: {
        title: "What We Do",
        intro: "Gal Data Labs designs and maintains tools for:",
        items: [
          "Primary source preservation",
          "Contextual translation of visual media",
          "Structured archival analysis",
          "Cross-era and cross-language research access"
        ],
        outro: "Our focus is not on producing commentary, but on enabling others to study, reference, and build upon original material with confidence."
      },
      principles: {
        title: "Research Principles",
        items: [
          { title: "Access", desc: "We prioritize access to primary cultural materials regardless of geography or language, while maintaining respect for original context and source integrity." },
          { title: "Source Integrity", desc: "We privilege original scans, direct translations, and documented appearances over summaries, reinterpretation, or narrative framing." },
          { title: "Cultural Continuity", desc: "We document youth culture as an evolving system across eras, regions, and communities, without privileging a single generation, market, or audience." }
        ]
      },
      history: {
        title: "Institutional History",
        items: [
           { year: '2005', title: 'Archive Collection Initiated', desc: 'Initial acquisition and preservation of Japanese youth fashion magazines including Egg, Ranzuki, and Popteen.' },
           { year: '2015', title: 'Media Recognition', desc: 'Featured by NHK for independent cultural preservation work within international communities.' },
           { year: '2024', title: 'Applied Research Milestone', desc: 'Recognized as an AI grant finalist for applying computer vision and language tools to cultural archives.' },
           { year: '2025', title: 'Research Platform Expansion', desc: 'Public release of internal archival and translation tools supporting structured analysis of magazine media.' },
           { year: '2026', title: 'Archive Growth & Localization', desc: 'Multilingual research support introduced. Archive exceeds 12,000 processed scans.' },
        ]
      },
      not: {
        title: "What We Are Not",
        intro: "Gal Data Labs is not:",
        items: [
          "a fan archive",
          "a nostalgia project",
          "a biography platform",
          "a trend forecasting blog",
          "a social media database"
        ],
        outro: "Our work is archival, analytical, and research-oriented."
      },
      usage: {
        title: "How the Archive Is Used",
        intro: "Materials processed and published through Gal Data Labs are used for:",
        items: [
          "academic and independent research",
          "design and cultural analysis",
          "media reference and citation",
          "translation and historical study"
        ],
        outro: "All content is presented for educational, archival, and analytical purposes."
      },
      scope: {
        title: "Institutional Scope",
        items: [
          { val: "20+", label: "years of archived material" },
          { val: "12,000+", label: "scans processed" },
          { val: "52", label: "countries accessing the archive" },
          { val: "4", label: "international media features" }
        ],
        note: "Figures reflect active research and archival operations."
      },
      closing: "Gal Data Labs exists to ensure that Japanese youth culture can be studied as knowledge — not reduced to imagery, memory, or trend cycles."
    },
    // Using English as fallback for JP/ES to ensure new copy is displayed correctly
    JP: {
      hero: {
        label: "About The Institution",
        title: "Cultural Research Infrastructure for Japanese Youth Media",
        desc: [
          "Gal Data Labs is an independent cultural research institution focused on the preservation, translation, and analysis of Japanese youth fashion and media.",
          "We develop infrastructure that enables long-term access to primary sources, with an emphasis on contextual accuracy, archival discipline, and cross-cultural legibility. Our work supports researchers, designers, writers, and institutions seeking to study youth culture through original materials rather than secondary interpretation.",
          "Gal Data Labs operates as a research layer — not a publication, not a trend platform, and not a fan archive."
        ]
      },
      context: {
        title: "Research Context",
        body: [
          "Japanese youth fashion media has historically circulated within closed language and distribution systems. While globally influential, much of this material remains inaccessible outside Japan, fragmented across private collections, expired publications, and untranslated archives.",
          "As a result, international understanding of these cultures often relies on partial references, visual fragments, or retrospective commentary rather than primary documentation.",
          "Gal Data Labs responds to this structural gap by building systems that preserve source material and make it usable for research without stripping cultural context."
        ]
      },
      whatWeDo: {
        title: "What We Do",
        intro: "Gal Data Labs designs and maintains tools for:",
        items: [
          "Primary source preservation",
          "Contextual translation of visual media",
          "Structured archival analysis",
          "Cross-era and cross-language research access"
        ],
        outro: "Our focus is not on producing commentary, but on enabling others to study, reference, and build upon original material with confidence."
      },
      principles: {
        title: "Research Principles",
        items: [
          { title: "Access", desc: "We prioritize access to primary cultural materials regardless of geography or language, while maintaining respect for original context and source integrity." },
          { title: "Source Integrity", desc: "We privilege original scans, direct translations, and documented appearances over summaries, reinterpretation, or narrative framing." },
          { title: "Cultural Continuity", desc: "We document youth culture as an evolving system across eras, regions, and communities, without privileging a single generation, market, or audience." }
        ]
      },
      history: {
        title: "Institutional History",
        items: [
           { year: '2005', title: 'Archive Collection Initiated', desc: 'Initial acquisition and preservation of Japanese youth fashion magazines including Egg, Ranzuki, and Popteen.' },
           { year: '2015', title: 'Media Recognition', desc: 'Featured by NHK for independent cultural preservation work within international communities.' },
           { year: '2024', title: 'Applied Research Milestone', desc: 'Recognized as an AI grant finalist for applying computer vision and language tools to cultural archives.' },
           { year: '2025', title: 'Research Platform Expansion', desc: 'Public release of internal archival and translation tools supporting structured analysis of magazine media.' },
           { year: '2026', title: 'Archive Growth & Localization', desc: 'Multilingual research support introduced. Archive exceeds 12,000 processed scans.' },
        ]
      },
      not: {
        title: "What We Are Not",
        intro: "Gal Data Labs is not:",
        items: [
          "a fan archive",
          "a nostalgia project",
          "a biography platform",
          "a trend forecasting blog",
          "a social media database"
        ],
        outro: "Our work is archival, analytical, and research-oriented."
      },
      usage: {
        title: "How the Archive Is Used",
        intro: "Materials processed and published through Gal Data Labs are used for:",
        items: [
          "academic and independent research",
          "design and cultural analysis",
          "media reference and citation",
          "translation and historical study"
        ],
        outro: "All content is presented for educational, archival, and analytical purposes."
      },
      scope: {
        title: "Institutional Scope",
        items: [
          { val: "20+", label: "years of archived material" },
          { val: "12,000+", label: "scans processed" },
          { val: "52", label: "countries accessing the archive" },
          { val: "4", label: "international media features" }
        ],
        note: "Figures reflect active research and archival operations."
      },
      closing: "Gal Data Labs exists to ensure that Japanese youth culture can be studied as knowledge — not reduced to imagery, memory, or trend cycles."
    },
    ES: {
      hero: {
        label: "About The Institution",
        title: "Cultural Research Infrastructure for Japanese Youth Media",
        desc: [
          "Gal Data Labs is an independent cultural research institution focused on the preservation, translation, and analysis of Japanese youth fashion and media.",
          "We develop infrastructure that enables long-term access to primary sources, with an emphasis on contextual accuracy, archival discipline, and cross-cultural legibility. Our work supports researchers, designers, writers, and institutions seeking to study youth culture through original materials rather than secondary interpretation.",
          "Gal Data Labs operates as a research layer — not a publication, not a trend platform, and not a fan archive."
        ]
      },
      context: {
        title: "Research Context",
        body: [
          "Japanese youth fashion media has historically circulated within closed language and distribution systems. While globally influential, much of this material remains inaccessible outside Japan, fragmented across private collections, expired publications, and untranslated archives.",
          "As a result, international understanding of these cultures often relies on partial references, visual fragments, or retrospective commentary rather than primary documentation.",
          "Gal Data Labs responds to this structural gap by building systems that preserve source material and make it usable for research without stripping cultural context."
        ]
      },
      whatWeDo: {
        title: "What We Do",
        intro: "Gal Data Labs designs and maintains tools for:",
        items: [
          "Primary source preservation",
          "Contextual translation of visual media",
          "Structured archival analysis",
          "Cross-era and cross-language research access"
        ],
        outro: "Our focus is not on producing commentary, but on enabling others to study, reference, and build upon original material with confidence."
      },
      principles: {
        title: "Research Principles",
        items: [
          { title: "Access", desc: "We prioritize access to primary cultural materials regardless of geography or language, while maintaining respect for original context and source integrity." },
          { title: "Source Integrity", desc: "We privilege original scans, direct translations, and documented appearances over summaries, reinterpretation, or narrative framing." },
          { title: "Cultural Continuity", desc: "We document youth culture as an evolving system across eras, regions, and communities, without privileging a single generation, market, or audience." }
        ]
      },
      history: {
        title: "Institutional History",
        items: [
           { year: '2005', title: 'Archive Collection Initiated', desc: 'Initial acquisition and preservation of Japanese youth fashion magazines including Egg, Ranzuki, and Popteen.' },
           { year: '2015', title: 'Media Recognition', desc: 'Featured by NHK for independent cultural preservation work within international communities.' },
           { year: '2024', title: 'Applied Research Milestone', desc: 'Recognized as an AI grant finalist for applying computer vision and language tools to cultural archives.' },
           { year: '2025', title: 'Research Platform Expansion', desc: 'Public release of internal archival and translation tools supporting structured analysis of magazine media.' },
           { year: '2026', title: 'Archive Growth & Localization', desc: 'Multilingual research support introduced. Archive exceeds 12,000 processed scans.' },
        ]
      },
      not: {
        title: "What We Are Not",
        intro: "Gal Data Labs is not:",
        items: [
          "a fan archive",
          "a nostalgia project",
          "a biography platform",
          "a trend forecasting blog",
          "a social media database"
        ],
        outro: "Our work is archival, analytical, and research-oriented."
      },
      usage: {
        title: "How the Archive Is Used",
        intro: "Materials processed and published through Gal Data Labs are used for:",
        items: [
          "academic and independent research",
          "design and cultural analysis",
          "media reference and citation",
          "translation and historical study"
        ],
        outro: "All content is presented for educational, archival, and analytical purposes."
      },
      scope: {
        title: "Institutional Scope",
        items: [
          { val: "20+", label: "years of archived material" },
          { val: "12,000+", label: "scans processed" },
          { val: "52", label: "countries accessing the archive" },
          { val: "4", label: "international media features" }
        ],
        note: "Figures reflect active research and archival operations."
      },
      closing: "Gal Data Labs exists to ensure that Japanese youth culture can be studied as knowledge — not reduced to imagery, memory, or trend cycles."
    }
  };

  const t = translations[language];

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative py-24 px-6 md:px-12 border-b border-black bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="mb-8">
                <span className="text-gal-pink font-bold uppercase tracking-widest text-xs block mb-4">
                    {t.hero.label}
                </span>
                <h1 className="font-serif text-4xl md:text-6xl leading-[1.1] text-black">
                    {t.hero.title}
                </h1>
            </div>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-serif">
                {t.hero.desc.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </div>
          </div>
          
          {/* Visual Sidebar */}
          <div className="hidden lg:block relative h-full min-h-[400px]">
             <div className="bg-gray-100 border border-black p-8 h-full flex flex-col justify-center items-center text-center">
                <Database size={48} className="text-gal-pink mb-4" strokeWidth={1} />
                <span className="font-mono text-xs uppercase tracking-widest text-gray-500">
                    Archival Infrastructure<br/>v.2.0.4
                </span>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: RESEARCH CONTEXT */}
      <section className="py-24 px-6 md:px-12 border-b border-black bg-gray-50">
        <div className="max-w-4xl mx-auto">
           <h2 className="font-serif text-3xl md:text-4xl mb-12 text-center">{t.context.title}</h2>
           <div className="prose prose-lg prose-stone mx-auto">
               {t.context.body.map((p, i) => (
                   <p key={i} className="text-gray-600 leading-8 mb-6">{p}</p>
               ))}
           </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE DO */}
      <section className="py-24 px-6 md:px-12 border-b border-black">
         <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
                <h2 className="font-serif text-3xl mb-8">{t.whatWeDo.title}</h2>
                <p className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-6">
                    {t.whatWeDo.intro}
                </p>
                <ul className="space-y-4 mb-8">
                    {t.whatWeDo.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-lg font-serif">
                            <span className="text-gal-pink mt-1.5">●</span>
                            {item}
                        </li>
                    ))}
                </ul>
                <p className="text-sm text-gray-600 italic border-l-2 border-gal-pink pl-4">
                    {t.whatWeDo.outro}
                </p>
            </div>
            
            <div className="bg-black text-white p-8 md:p-12 flex flex-col justify-center">
                <h3 className="font-bold text-xs uppercase tracking-widest text-gal-pink mb-8">{t.principles.title}</h3>
                <div className="space-y-8">
                    {t.principles.items.map((principle, i) => (
                        <div key={i}>
                            <h4 className="font-serif text-xl mb-2">{principle.title}</h4>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {principle.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
         </div>
      </section>

      {/* SECTION 4: HISTORY */}
      <section className="py-24 px-6 md:px-12 border-b border-black bg-white">
         <div className="max-w-3xl mx-auto">
            <SectionTitle english={t.history.title} centered={true} />
            
            <div className="relative border-l border-gray-300 ml-4 md:ml-0 space-y-16 pl-8 md:pl-12 mt-16">
               {t.history.items.map((item, i) => (
                 <div key={i} className="relative group">
                    <span className="absolute -left-[37px] md:-left-[53px] top-1.5 w-2.5 h-2.5 bg-white border-2 border-gray-300 rounded-full group-hover:border-gal-pink group-hover:bg-gal-pink transition-colors"></span>
                    <span className="text-xs font-bold font-mono text-gal-pink mb-2 block tracking-widest">{item.year}</span>
                    <h3 className="font-serif text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION 5: WHAT WE ARE NOT / USAGE */}
      <section className="py-24 px-6 md:px-12 bg-gal-gray border-b border-black">
         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* What We Are Not */}
            <div className="bg-white p-8 md:p-12 border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                    <X size={24} className="text-gal-pink" />
                    <h3 className="font-serif text-2xl">{t.not.title}</h3>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{t.not.intro}</p>
                <ul className="space-y-3 mb-8">
                    {t.not.items.map((item, i) => (
                        <li key={i} className="text-gray-500 line-through decoration-gal-pink decoration-1">
                            {item}
                        </li>
                    ))}
                </ul>
                <p className="text-sm font-bold">{t.not.outro}</p>
            </div>

            {/* How It Is Used */}
            <div className="bg-white p-8 md:p-12 border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6">
                    <BookOpen size={24} className="text-gal-pink" />
                    <h3 className="font-serif text-2xl">{t.usage.title}</h3>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">{t.usage.intro}</p>
                <ul className="space-y-3 mb-8">
                    {t.usage.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 font-serif text-lg">
                            <span className="text-gal-pink">→</span> {item}
                        </li>
                    ))}
                </ul>
                <p className="text-xs text-gray-500 uppercase tracking-wide border-t border-gray-100 pt-4">
                    {t.usage.outro}
                </p>
            </div>
         </div>
      </section>

      {/* SECTION 6: SCOPE & CLOSING */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
                <h2 className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-12">{t.scope.title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {t.scope.items.map((item, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <span className="font-serif text-4xl md:text-5xl font-bold mb-3 block">{item.val}</span>
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 max-w-[120px] mx-auto block">
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
                <p className="text-[10px] text-gray-400 mt-12 italic">{t.scope.note}</p>
            </div>

            <div className="border-t border-black pt-16 text-center">
                <Globe size={32} className="text-gal-pink mx-auto mb-6" strokeWidth={1} />
                <p className="font-serif text-xl md:text-3xl leading-tight max-w-4xl mx-auto text-gray-800">
                    "{t.closing}"
                </p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default About;