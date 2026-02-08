
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ChevronDown, BookOpen, Clock, BarChart3, Star, ScanLine, Zap, Brain, Database, X } from 'lucide-react';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { posts } from '../data/posts';

const Blog: React.FC = () => {
  const { language } = useLanguage();
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [activeSort, setActiveSort] = useState("Latest");

  // Translation Dictionary
  const translations = {
    EN: {
      header: 'Research Journal',
      subheader: 'Cultural Analysis Infrastructure',
      dataModules: 'DATA_MODULES (FILTERS)',
      viewing: 'Viewing',
      allResearch: 'All Research',
      sortBy: 'Sort By',
      sortOptions: ["Latest", "Most Read", "Trending"],
      trending: 'Trending This Week',
      mostRead: 'Most Read This Month',
      archive: 'IN OUR ARCHIVE',
      archiveStats: '500+ Research Articles • 2,847 Scans Analyzed',
      browseArchive: 'Browse Complete Archive',
      newsletter: {
        title: 'Get Research Delivered',
        desc: 'New articles every week + exclusive insights + 4 bonus scans/month',
        free: 'Free Subscription',
        placeholder: 'Enter your email address',
        subscribe: 'Subscribe'
      },
      featuredLabel: 'LATEST RESEARCH',
      readFull: 'Read Full Analysis',
      read: 'Read',
      noResults: 'No research found for this module yet.',
      clear: 'Clear Filters',
      modules: {
        mod1: {
          category: "MAGAZINE SCANS",
          title: "Translation Matrix",
          desc: "Raw intelligence from the source. Full translations of Blenda, Popteen, and Egg, powered by Magazine Translator Pro.",
          tags: ["#GYARU MAGAZINE SCANS", "#ENGLISH TRANSLATIONS"]
        },
        mod2: {
          category: "TUTORIALS & HOW-TO",
          title: "Aesthetic Extraction",
          desc: "Replicating the code. Step-by-step reconstruction of the 'Wide-Eyed Look' and 'Vintage Summer Hair' using modern tools.",
          tags: ["#GYARU MAKEUP TUTORIAL", "#2000S HAIR GUIDE"]
        },
        mod3: {
          category: "CULTURAL ANALYSIS",
          title: "The Gyaru Mindset",
          desc: "Beyond the visual. Analyzing the cultural processor: From the '1-Month Diet' pressure to the 'Pheromone' perfume shift.",
          tags: ["#GYARU HISTORY", "#MOTE-KO MEANING"]
        },
        mod4: {
          category: "FASHION DEEP DIVES",
          title: "Brand Data",
          desc: "Profile data on the titans of Shibuya 109. Deep dives into ALBA ROSA, MOUSSY, and the mechanics of 'Petit Celeb Style'.",
          tags: ["#SHIBUYA 109 HISTORY", "#BRAND PROFILES"]
        }
      }
    },
    JP: {
      header: '研究ジャーナル',
      subheader: '文化分析インフラ',
      dataModules: 'データモジュール (フィルター)',
      viewing: '表示中',
      allResearch: 'すべての研究',
      sortBy: '並び替え',
      sortOptions: ["最新", "人気", "トレンド"],
      trending: '今週のトレンド',
      mostRead: '今月の人気記事',
      archive: 'アーカイブ',
      archiveStats: '500+ 研究記事 • 2,847 スキャン分析済み',
      browseArchive: 'アーカイブを閲覧',
      newsletter: {
        title: '研究を購読する',
        desc: '毎週の新着記事 + 独占インサイト + 毎月4回のボーナススキャン',
        free: '無料購読',
        placeholder: 'メールアドレスを入力',
        subscribe: '登録する'
      },
      featuredLabel: '最新の研究',
      readFull: '分析全文を読む',
      read: '読む',
      noResults: 'このモジュールの研究はまだありません。',
      clear: 'フィルターを解除',
      modules: {
        mod1: {
          category: "雑誌スキャン",
          title: "翻訳マトリックス",
          desc: "ソースからの生の情報。Magazine Translator Proを使用した、Blenda、Popteen、Eggの完全翻訳。",
          tags: ["#ギャル雑誌", "#翻訳"]
        },
        mod2: {
          category: "チュートリアル",
          title: "美的抽出",
          desc: "コードの再現。現代のツールを使用した「デカ目メイク」や「ヴィンテージサマーヘア」の段階的な再構築。",
          tags: ["#ギャルメイク", "#ヘアガイド"]
        },
        mod3: {
          category: "文化分析",
          title: "ギャルマインドセット",
          desc: "視覚を超えて。文化的プロセッサの分析：「1ヶ月ダイエット」のプレッシャーから「フェロモン」香水へのシフトまで。",
          tags: ["#ギャル史", "#モテ子"]
        },
        mod4: {
          category: "ファッション深堀り",
          title: "ブランドデータ",
          desc: "渋谷109の巨人たちのプロファイルデータ。ALBA ROSA、MOUSSY、そして「プチセレブスタイル」のメカニズムへの深堀り。",
          tags: ["#109歴史", "#ブランド分析"]
        }
      }
    },
    ES: {
      header: 'Diario de Investigación',
      subheader: 'Infraestructura de Análisis Cultural',
      dataModules: 'MÓDULOS DE DATOS (FILTROS)',
      viewing: 'Viendo',
      allResearch: 'Toda la Investigación',
      sortBy: 'Ordenar por',
      sortOptions: ["Reciente", "Más Leído", "Tendencias"],
      trending: 'Tendencias de la Semana',
      mostRead: 'Más Leído este Mes',
      archive: 'EN NUESTRO ARCHIVO',
      archiveStats: '500+ Artículos • 2,847 Escaneos Analizados',
      browseArchive: 'Explorar Archivo Completo',
      newsletter: {
        title: 'Recibe la Investigación',
        desc: 'Nuevos artículos cada semana + ideas exclusivas + 4 escaneos extra/mes',
        free: 'Suscripción Gratuita',
        placeholder: 'Introduce tu email',
        subscribe: 'Suscribirse'
      },
      featuredLabel: 'INVESTIGACIÓN RECIENTE',
      readFull: 'Leer Análisis Completo',
      read: 'Leer',
      noResults: 'Aún no hay investigación para este módulo.',
      clear: 'Borrar Filtros',
      modules: {
        mod1: {
          category: "ESCANEOS DE REVISTAS",
          title: "Matriz de Traducción",
          desc: "Inteligencia cruda desde la fuente. Traducciones completas de Blenda, Popteen y Egg, impulsadas por Magazine Translator Pro.",
          tags: ["#REVISTAS GYARU", "#TRADUCCIONES"]
        },
        mod2: {
          category: "TUTORIALES",
          title: "Extracción Estética",
          desc: "Replicando el código. Reconstrucción paso a paso del 'Look de Ojos Grandes' y 'Cabello de Verano Vintage' usando herramientas modernas.",
          tags: ["#MAQUILLAJE GYARU", "#GUÍA PELO 2000S"]
        },
        mod3: {
          category: "ANÁLISIS CULTURAL",
          title: "La Mentalidad Gyaru",
          desc: "Más allá de lo visual. Analizando el procesador cultural: Desde la presión de la 'Dieta de 1 Mes' hasta el cambio al perfume 'Feromona'.",
          tags: ["#HISTORIA GYARU", "#SIGNIFICADO MOTE-KO"]
        },
        mod4: {
          category: "MODA A FONDO",
          title: "Datos de Marca",
          desc: "Datos de perfil sobre los titanes de Shibuya 109. Profundización en ALBA ROSA, MOUSSY y la mecánica del 'Estilo Petit Celeb'.",
          tags: ["#HISTORIA SHIBUYA 109", "#PERFILES MARCA"]
        }
      }
    }
  };

  const t = translations[language];

  // Map modules with translations
  const localizedModules = [
    { id: "MOD_01", icon: ScanLine, ...t.modules.mod1 },
    { id: "MOD_02", icon: Zap, ...t.modules.mod2 },
    { id: "MOD_03", icon: Brain, ...t.modules.mod3 },
    { id: "MOD_04", icon: Database, ...t.modules.mod4 },
  ];

  // Logic: Sort posts by ID descending. The newest post (highest ID) becomes the feature.
  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => b.id - a.id);
  }, []);

  const featuredPost = sortedPosts[0];
  
  // Grid posts: if no filter, show all EXCEPT the featured one (to avoid duplication). 
  // If filtered, show all matching.
  const gridPosts = useMemo(() => {
    if (!activeModule) {
      return sortedPosts.slice(1);
    }
    return sortedPosts.filter(post => post.moduleId === activeModule);
  }, [activeModule, sortedPosts]);

  // Helper to get localized category name
  const getCategory = (moduleId: string) => {
    const mod = localizedModules.find(m => m.id === moduleId);
    return mod ? mod.category : 'Research';
  };

  const trendingTags = [
    "#NatsumiYoshida", "#AlbaRosa", "#Y2KRevival", "#EggMagazine", 
    "#GanguroMakeup", "#Shibuya109", "#HeiseiGyaru", "#BottomLashes"
  ];

  const mostReadPosts = [
    { title: "The Complete Guide to Egg Magazine (1995-2014)", count: "34,521 reads" },
    { title: "Why Alba Rosa Dominated 2005-2007", count: "28,394 reads" },
    { title: "Ganguro Makeup: A Technical Breakdown", count: "22,187 reads" },
    { title: "The Economics of Shibuya 109", count: "19,442 reads" },
    { title: "Where Are They Now? Iconic Egg Models", count: "17,891 reads" }
  ];

  return (
    <div className="bg-white min-h-screen">
      
      {/* HEADER */}
      <section className="pt-32 pb-16 px-6 md:px-12 bg-white text-center border-b border-black">
        <span className="text-xs font-mono text-gray-400 mb-4 block">// {t.dataModules}</span>
        <h1 className="font-serif text-4xl md:text-6xl uppercase tracking-widest mb-4">{t.header}</h1>
        <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">
          Gal Data Labs • {t.subheader}
        </p>
      </section>

      {/* 
         DATA MODULES (FILTERS) 
      */}
      <section className="px-6 md:px-12 py-12 bg-gray-50 border-b border-black">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {localizedModules.map((mod) => (
               <div 
                  key={mod.id}
                  onClick={() => setActiveModule(activeModule === mod.id ? null : mod.id)}
                  className={`
                    relative bg-white border-2 p-8 cursor-pointer transition-all duration-300 group
                    ${activeModule === mod.id 
                       ? 'border-gal-pink shadow-[8px_8px_0px_0px_rgba(255,20,147,1)]' 
                       : 'border-transparent hover:border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
                    }
                  `}
               >
                  <span className={`absolute top-6 right-6 font-mono text-xs font-bold ${activeModule === mod.id ? 'text-gal-pink' : 'text-gray-300'}`}>
                     {mod.id}
                  </span>
                  <div className={`w-12 h-12 flex items-center justify-center mb-6 transition-colors ${activeModule === mod.id ? 'bg-gal-pink text-white' : 'bg-gal-pink text-white group-hover:scale-110 duration-300'}`}>
                     <mod.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-4">
                     <span className="text-xs font-bold text-gal-pink uppercase tracking-widest">
                        {mod.category}
                     </span>
                     <h3 className="font-serif text-3xl md:text-4xl leading-none">
                        {mod.title}
                     </h3>
                     <div className={`pl-4 border-l-2 ${activeModule === mod.id ? 'border-gal-pink' : 'border-gray-200 group-hover:border-black'}`}>
                        <p className="text-sm text-gray-600 leading-relaxed">
                           {mod.desc}
                        </p>
                     </div>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {mod.tags.map(tag => (
                           <span key={tag} className="bg-gray-100 text-[10px] font-mono px-2 py-1 text-gray-500 uppercase">
                              {tag}
                           </span>
                        ))}
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 
         ACTIVE VIEW BAR 
      */}
      <section className="sticky top-20 z-40 bg-white border-b border-black px-6 md:px-12 py-4 shadow-sm">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="flex items-center gap-4">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.viewing}:</span>
                 {activeModule ? (
                    <div className="flex items-center gap-2 bg-gal-pink text-white px-3 py-1 text-xs font-bold uppercase tracking-widest animate-[fadeIn_0.3s_ease-out]">
                       {localizedModules.find(m => m.id === activeModule)?.title}
                       <button onClick={(e) => { e.stopPropagation(); setActiveModule(null); }} className="hover:text-black">
                          <X size={14} />
                       </button>
                    </div>
                 ) : (
                    <div className="px-3 py-1 text-xs font-bold uppercase tracking-widest border border-black text-black">
                       {t.allResearch}
                    </div>
                 )}
             </div>
             
             <div className="flex items-center gap-2 group cursor-pointer relative">
                 <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.sortBy}:</span>
                 <div className="flex items-center gap-1">
                     <span className="text-xs font-bold uppercase tracking-widest">{activeSort}</span>
                     <ChevronDown size={14} />
                 </div>
                 <div className="absolute top-full right-0 mt-2 bg-white border border-black p-2 hidden group-hover:block w-40 shadow-lg">
                    {t.sortOptions.map(opt => (
                        <button 
                            key={opt}
                            onClick={() => setActiveSort(opt)}
                            className="block w-full text-left px-2 py-2 text-xs font-bold uppercase hover:bg-gray-100"
                        >
                            {opt}
                        </button>
                    ))}
                 </div>
             </div>
         </div>
      </section>

      {/* 
         FEATURED POST (Always the newest post, visible only when not filtering)
      */}
      {!activeModule && featuredPost && (
      <section className="py-16 px-6 md:px-12 border-b border-black bg-white">
          <div className="max-w-6xl mx-auto">
              <Link to={featuredPost.link || '/blog'}>
              <div className="border border-black bg-white group hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300">
                  <div className="aspect-[21/9] overflow-hidden relative border-b border-black">
                      <img 
                        src={featuredPost.image} 
                        alt={featuredPost.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                      />
                      <div className="absolute top-4 left-4 bg-gal-pink text-white text-xs font-bold px-3 py-1.5 uppercase tracking-widest flex items-center gap-2">
                          <Star size={12} fill="currentColor" /> {t.featuredLabel}
                      </div>
                  </div>
                  <div className="p-8 md:p-12">
                      <h2 className="font-serif text-3xl md:text-5xl mb-6 leading-tight group-hover:text-gal-pink transition-colors">
                          {featuredPost.title}
                      </h2>
                      <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl leading-relaxed">
                          {featuredPost.excerpt}
                      </p>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-t border-gray-100 pt-6">
                          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest flex items-center gap-2">
                              <Clock size={14} /> {featuredPost.meta}
                          </span>
                          <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gal-pink hover:border-gal-pink transition-colors flex items-center gap-2">
                              {t.readFull} <ArrowRight size={16} />
                          </button>
                      </div>
                  </div>
              </div>
              </Link>
          </div>
      </section>
      )}

      {/* 
         MAIN CONTENT GRID 
      */}
      <section className="py-24 px-6 md:px-12 border-b border-black bg-white min-h-[50vh]">
          <div className="max-w-7xl mx-auto">
              {gridPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {gridPosts.map((post) => (
                          <div key={post.id} className="group cursor-pointer flex flex-col h-full border border-transparent hover:border-gray-200 p-4 -m-4 transition-colors">
                            <Link to={post.link || '/blog'} className="flex flex-col h-full">
                              <div className="aspect-[4/3] bg-gray-100 mb-6 overflow-hidden border border-black relative">
                                  <img 
                                    src={post.image} 
                                    alt={post.title} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
                                  />
                                  <div className="absolute bottom-0 left-0 bg-white border-t border-r border-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                                      {getCategory(post.moduleId)}
                                  </div>
                              </div>
                              <div className="flex flex-col flex-grow">
                                  <h3 className="font-serif text-2xl leading-tight mb-3 group-hover:text-gal-pink transition-colors">
                                      {post.title}
                                  </h3>
                                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                      {post.excerpt}
                                  </p>
                                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                                      <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">
                                          {post.meta}
                                      </span>
                                      <span className="text-xs font-bold uppercase flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                                          {t.read} <ArrowRight size={12} />
                                      </span>
                                  </div>
                              </div>
                            </Link>
                          </div>
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-20">
                      <p className="font-serif text-2xl text-gray-400 italic">{t.noResults}</p>
                      <button onClick={() => setActiveModule(null)} className="mt-4 text-xs font-bold uppercase tracking-widest border-b border-black">{t.clear}</button>
                  </div>
              )}
          </div>
      </section>

      {/* TRENDING TOPICS */}
      <section className="py-16 px-6 md:px-12 border-b border-black bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                  <TrendingUp className="text-gal-pink" size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest">{t.trending}</h3>
              </div>
              
              <div className="flex flex-wrap gap-4">
                  {trendingTags.map(tag => (
                      <button 
                        key={tag}
                        className="px-6 py-3 border border-gray-200 bg-gray-50 text-sm font-mono text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all duration-300 uppercase tracking-wide"
                      >
                          {tag}
                      </button>
                  ))}
              </div>
          </div>
      </section>

      {/* MOST READ SIDEBAR SECTION */}
      <section className="py-24 px-6 md:px-12 border-b border-black bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b-2 border-black">
                      <BarChart3 size={20} />
                      <h3 className="font-bold text-sm uppercase tracking-widest">{t.mostRead}</h3>
                  </div>
                  <div className="space-y-6">
                      {mostReadPosts.map((post, idx) => (
                          <div key={idx} className="group cursor-pointer flex gap-4 items-start">
                              <span className="font-serif text-3xl font-bold text-gray-200 group-hover:text-gal-pink transition-colors leading-none">
                                  0{idx + 1}
                              </span>
                              <div>
                                  <h4 className="font-serif text-lg leading-tight mb-1 group-hover:underline decoration-gal-pink decoration-2 underline-offset-4">
                                      {post.title}
                                  </h4>
                                  <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                                      {post.count}
                                  </span>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              <div className="bg-gal-gray border border-black p-10 flex flex-col justify-center text-center">
                  <BookOpen size={32} className="text-gal-pink mx-auto mb-6" strokeWidth={1.5} />
                  <h2 className="font-bold text-sm uppercase tracking-[0.3em] text-gray-500 mb-6">
                      {t.archive}
                  </h2>
                  <p className="font-serif text-3xl md:text-4xl mb-8 leading-tight">
                      {t.archiveStats.split('•').map((part, i) => (
                        <React.Fragment key={i}>
                          {part.trim()}
                          {i < 1 && <br/>}
                        </React.Fragment>
                      ))}
                  </p>
                  <Button variant="outline" className="border-black hover:bg-black hover:text-white bg-white mx-auto px-8">
                      {t.browseArchive}
                  </Button>
              </div>
          </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="py-24 px-6 md:px-12 bg-black text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="max-w-2xl mx-auto text-center relative z-10">
              <div className="inline-block bg-gal-pink text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 mb-6">
                  {t.newsletter.free}
              </div>
              <h2 className="font-serif text-4xl md:text-5xl mb-6">{t.newsletter.title}</h2>
              <p className="text-gray-400 mb-10 text-lg">
                  {t.newsletter.desc}
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                  <input 
                      type="email" 
                      placeholder={t.newsletter.placeholder}
                      className="flex-grow bg-white/10 border border-white/20 text-white placeholder-gray-500 px-6 py-4 focus:outline-none focus:border-gal-pink font-mono text-sm"
                  />
                  <button className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-gal-pink hover:text-white transition-colors">
                      {t.newsletter.subscribe}
                  </button>
              </div>
          </div>
      </section>

    </div>
  );
};

export default Blog;
