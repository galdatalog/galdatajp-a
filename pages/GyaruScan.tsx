import React, { useEffect, useState, useRef } from 'react';
import { Upload, Sparkles, Search, Download, Check, FileText, Image as ImageIcon, ScanLine, Cpu, Languages, Zap, MoveHorizontal, X, History, Quote, Layers, BookOpen, AlertTriangle, Clock, RefreshCw, Unlock, ArrowRight, TrendingUp, AlertCircle, FileWarning, Hourglass, Siren } from 'lucide-react';
import Button from '../components/Button';
import Accordion from '../components/Accordion';
import ScrollReveal from '../components/ScrollReveal';
import { FAQItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

// Comparison Slider Component
const ComparisonSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(55);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
      setSliderPosition(percent);
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (isDragging.current) handleMove(e.touches[0].clientX);
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[3/4] bg-white cursor-col-resize select-none overflow-hidden border-2 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] group"
      onMouseDown={() => isDragging.current = true}
      onMouseUp={stopDragging}
      onMouseLeave={stopDragging}
      onMouseMove={onMouseMove}
      onTouchStart={() => isDragging.current = true}
      onTouchEnd={stopDragging}
      onTouchMove={onTouchMove}
      onClick={(e) => handleMove(e.clientX)}
    >
       {/* LAYER 1: TRANSLATED BASE */}
       <div className="absolute inset-0 bg-[#f8f8f8] flex flex-col p-6 md:p-8">
           <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FF1493 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
           <div className="mt-auto relative z-10 space-y-2 opacity-50 grayscale transition-all duration-500">
               <div className="w-full h-32 border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
                   <span className="text-xs text-gray-400 font-mono">IMAGE_LAYER_CLEARED</span>
               </div>
           </div>
           <div className="absolute bottom-0 right-0 bg-gal-pink text-white text-xs font-bold px-4 py-2 uppercase tracking-widest z-20">
              Research-Grade Analysis
           </div>
       </div>

       {/* LAYER 2: ORIGINAL IMAGE */}
       <div 
        className="absolute inset-0 overflow-hidden border-r-4 border-gal-pink z-20 bg-gray-100"
        style={{ width: `${sliderPosition}%` }}
       >
          <div className="relative w-full h-full">
              <img 
                  src="https://i.pinimg.com/736x/51/e2/54/51e254b3e85a9a7b9a2ed801ad61a8c9.jpg" 
                  alt="Original Scan" 
                  className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-black text-white text-xs font-bold px-4 py-2 uppercase tracking-widest z-20">
                  Your Collection
              </div>
          </div>
       </div>

       {/* LAYER 3: HUD */}
       <div className="absolute inset-0 z-30 pointer-events-none p-6 md:p-8 flex flex-col justify-between">
           <div className="relative">
               <div className="absolute -top-4 -right-4 z-50 animate-[spin_20s_linear_infinite]">
                    <div className="w-24 h-24 bg-gal-pink text-white rounded-full flex items-center justify-center text-[10px] font-black text-center leading-tight shadow-xl border-2 border-white transform rotate-12">
                        EXTREME<br/>MANBA<br/>STYLE
                    </div>
               </div>
               <div className="bg-white/90 backdrop-blur-md border border-gal-pink p-5 shadow-lg max-w-md relative overflow-hidden group-hover:bg-white/95 transition-colors duration-300">
                   <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-gal-pink"></div>
                   <div className="flex justify-between items-start mb-2">
                       <span className="bg-black text-white text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-widest">Translated_Headline</span>
                       <span className="text-[9px] font-mono text-gal-pink font-bold animate-pulse">● LIVE ANALYSIS</span>
                   </div>
                   <h2 className="font-serif text-4xl md:text-5xl text-gal-pink leading-[0.85] mb-2 tracking-tighter">
                       ALOHA LO-HA
                   </h2>
                   <p className="font-serif italic text-xl text-black border-b border-gray-200 pb-3 mb-3">
                       "We bring the summer yO!!"
                   </p>
                   <div className="space-y-2">
                       <div className="flex gap-2 text-[10px]">
                           <span className="font-bold uppercase min-w-[60px]">Context:</span>
                           <span className="text-gray-600 leading-tight">Extreme Manba Summer Style (The Yutomo Edition). Featuring "Friends of Filth" with deep MAC foundation.</span>
                       </div>
                   </div>
               </div>
           </div>

           <div className="absolute top-1/2 right-8 transform -translate-y-1/2 pointer-events-auto cursor-col-resize z-50">
               <div 
                 className="w-20 h-20 bg-[#FFD700] rounded-full border-2 border-black flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform active:scale-95 animate-bounce"
                 style={{ animationDuration: '3s' }}
                 onMouseDown={() => isDragging.current = true}
                 onTouchStart={() => isDragging.current = true}
               >
                   <MoveHorizontal size={24} className="mb-1" />
                   <span className="text-[9px] font-black uppercase">DRAG ME</span>
               </div>
           </div>

           <div className="flex flex-col gap-4 mt-auto">
               <div className="self-start">
                   <div className="bg-white/90 backdrop-blur-sm px-4 py-3 border-l-4 border-[#FF0099] shadow-sm transform transition-transform duration-300 hover:scale-105 hover:bg-white cursor-help">
                       <p className="text-sm font-bold text-black font-sans">夏はウチらが連れてくるyOッ!!</p>
                       <p className="text-[8px] text-gray-400 uppercase tracking-widest mt-1">Original Text Layer</p>
                   </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/95 backdrop-blur border border-gray-200 p-3 shadow-sm">
                       <span className="text-[8px] font-bold uppercase text-gray-400 block mb-1">Subject Identity</span>
                       <span className="text-sm font-bold block">YUTOMO GROUP</span>
                       <span className="text-[9px] italic text-gray-500">"Friends of Filth"</span>
                   </div>
                   <div className="bg-white/95 backdrop-blur border border-gray-200 p-3 shadow-sm">
                       <span className="text-[8px] font-bold uppercase text-gray-400 block mb-1">Aesthetic</span>
                       <span className="text-sm font-bold block">TROPICAL MANBA</span>
                       <span className="text-[9px] text-gray-500">Shiro-Nuri / Hibiscus</span>
                   </div>
               </div>
               <div className="bg-black text-white p-3 flex justify-between items-center text-[9px] uppercase tracking-widest font-bold">
                   <div>
                       <span className="text-gal-pink mr-2">Detected Brands:</span>
                       ALBA ROSA • CECIL McBEE • ED HARDY
                   </div>
                   <div>
                       <span className="text-gal-pink mr-2">Location:</span>
                       SHIBUYA (ATOM)
                   </div>
               </div>
           </div>
       </div>

       {/* SLIDER HANDLE */}
       <div 
        className="absolute top-0 bottom-0 w-1 bg-gal-pink cursor-col-resize z-40 flex items-center justify-center hover:w-1.5 transition-all shadow-[0_0_20px_rgba(255,20,147,0.6)]"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
       >
          <div className="h-12 w-6 bg-gal-pink border-2 border-white rounded-full flex flex-col items-center justify-center gap-1 shadow-lg">
             <div className="w-0.5 h-3 bg-white rounded-full"></div>
          </div>
       </div>

    </div>
  );
};

const GyaruScan: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [selectedPack, setSelectedPack] = useState(1);
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Translations
  const translations = {
    EN: {
      hero: {
        system: "System Online v1.0",
        title: "Read Japanese gyaru magazines as primary sources.",
        desc: "GyaruScan is an archival interface that presents original pages alongside translation, cultural context, and stylistic analysis—on a single screen.",
        btnPrimary: "Start a scan",
        btnSecondary: "How it works"
      },
      benefits: {
        title: "WHAT YOU GET WITH EVERY SCAN",
        context: { title: "UNDERSTAND THE CONTEXT", desc: "Not just words—cultural references, slang, and era-specific meanings explained in depth. Know why 'gan-meku' meant everything in 2006." },
        decode: { title: "DECODE THE STYLE", desc: "Outfit breakdowns identifying brands, styling techniques, and modern equivalents. Find today's Alba Rosa or recreate that 2005 coordinate." },
        history: { title: "DISCOVER THE HISTORY", desc: "Every scan includes historical context: when this style peaked, who influenced it, how it evolved. Turn magazines into timelines." },
        cite: { title: "CITE WITH CONFIDENCE", desc: "Generate research-grade citations and structured data. Perfect for theses, articles, or just knowing you're getting the facts right." },
        preserve: { title: "PRESERVE THE DETAILS", desc: "Extract fashion modules, brand mentions, model profiles, and cultural insights that would take hours to research manually." }
      },
      comparison: {
        title: "WHY NOT JUST...",
        google: { title: "Google Translate?", points: ["Breaks on magazine layouts", "Misses cultural context completely", "Can't handle gyaru slang or brand names", "No historical analysis or fashion breakdowns"] },
        translator: { title: "Hire a Translator?", points: ["$50-200 per magazine spread", "Still need cultural expertise (extra cost)", "Wait days or weeks for results", "No structured output for research"] },
        pictures: { title: "Just Look at Pictures?", points: ["Miss the stories, interviews, advice columns", "Can't understand product descriptions or prices", "Lose context about why styles mattered", "Can't cite or reference specific content"] },
        gyaruscan: { title: "GyaruScan", points: ["2-5 minutes per scan", "Cultural analysis included", "Fashion breakdowns automatic", "Research-grade citations generated", "Modern brand equivalents provided", "Built specifically for Japanese magazines"] }
      },
      stats: {
        title: "GYARUSCAN BY THE NUMBERS",
        items: [
          { value: "200+", label: "Pages Decoded (Early Access)" },
          { value: "4", label: "Languages (EN, ES, FR, KR)" },
          { value: "Heisei–Reiwa", label: "Era Focus" },
          { value: "Private Beta", label: "Limited Access" }
        ]
      },
      urgency: {
        title: "Why This Work Cannot Wait",
        tagline: "We are racing against physical decay, memory loss, and historical revisionism.",
        magazines: { title: "DISAPPEARING MEDIA", desc: "Physical gyaru magazines from 2000-2010 are degrading. Paper yellows. Bindings crack. Colors fade.", points: ["Egg: Ceased 2014", "Popteen Era: Ended 2012", "Scarcity: High"], footer: "Status: Critical Decay" },
        people: { title: "FADING MEMORY", desc: "The women who lived gyaru culture are in their 30s and 40s now. Iconic models have retired. Firsthand memories are fading.", points: ["Model Retirements", "Shop Closures", "Context Loss"], footer: "Status: Irreversible" },
        revival: { title: "SURFACE REVIVAL", desc: "Gen Z is discovering gyaru via TikTok (#gyaru 500M+ views), but without sources, the history is being rewritten as fast fashion aesthetics.", points: ["TikTok Trends", "SHEIN Copies", "History Rewrite"], footer: "Status: Distortion Risk" },
        gatekeeping: { title: "ACTIVE GATEKEEPING", desc: "Every day, someone is told they aren't 'real' gyaru because they lack access to sources that are locked behind language barriers.", points: ["Elitism", "Language Walls", "Bad Actors"], footer: "Status: Ongoing Harm" }
      },
      cta: {
        action: "ACTION REQUIRED",
        title: "BE PART OF THE SOLUTION",
        btn1: "Translate Your Magazines",
        btn2: "Read Our Research",
        btn3: "Join the Movement",
        quote: "The question isn't \"why now?\" The question is: \"What if we wait too long?\""
      },
      pricing: {
        title: "Pricing",
        desc: "We use a credit system so you never pay for a subscription you don't use. Credits never expire.",
        disclaimer: "GyaruScan is designed for study, documentation, and cultural research — not mass scraping.",
        free: { title: "Free Tier", price: "$0", sub: "For casual browsing", features: ["3 Scans / week", "Archive Briefing included", "Watermarked exports", "No scan history"] },
        credits: { title: "Credit Packs", sub: "Pay once, keep forever. Unlock full features.", pack1: "Starter", pack2: "Standard", pack3: "Pro", pack4: "Archive", btn: "Purchase Credits" }
      },
      faq: [
        { q: "How do credit packs work?", a: "Credits are a one-time purchase and never expire. 1 credit = 1 magazine page translation. You can use them whenever you want, whether that's today or next year." },
        { q: "What is the 'Archive Briefing'?", a: "It's our signature AI analysis that summarizes the page's vibe, key trends, and cultural context in a 10/10 scale format, giving you a snapshot of the content before you even read the text." },
        { q: "What happens on the Free Tier?", a: "You get 3 scans per week for free. You get the full Archive Briefing and translation, but exports are watermarked and we don't store your scan history." },
        { q: "Can I use this for commercial work?", a: "Our standard terms are for personal research and archiving. If you need to use translations for commercial publications, please contact us for a commercial license." }
      ]
    },
    JP: {
      hero: {
        system: "システム稼働中 v1.0",
        title: "ギャル雑誌を一次資料として読む。",
        desc: "GyaruScanは、オリジナルのページと翻訳、文化的背景、文体分析を単一の画面で提示するアーカイブインターフェースです。",
        btnPrimary: "スキャンを開始",
        btnSecondary: "仕組みを見る"
      },
      benefits: {
        title: "スキャンごとの提供価値",
        context: { title: "文脈を理解する", desc: "言葉だけでなく、文化的参照、スラング、時代特有の意味を深く説明します。なぜ2006年に「ガンメク」が重要だったのかを知ることができます。" },
        decode: { title: "スタイルを解読する", desc: "ブランド、スタイリング技術、現代の同等品を特定するコーディネート分析。当時のALBA ROSAや2005年のコーディネートを再現します。" },
        history: { title: "歴史を発見する", desc: "すべてのスキャンに歴史的文脈が含まれます。そのスタイルがいつピークを迎え、誰が影響を与え、どのように進化したか。雑誌を年表に変えます。" },
        cite: { title: "自信を持って引用する", desc: "研究レベルの引用と構造化データを生成します。論文や記事、あるいは事実確認に最適です。" },
        preserve: { title: "詳細を保存する", desc: "手作業では数時間かかるファッションモジュール、ブランドへの言及、モデルのプロフィール、文化的洞察を抽出します。" }
      },
      comparison: {
        title: "なぜ既存のツールでは不十分なのか",
        google: { title: "Google翻訳", points: ["雑誌のレイアウトで崩れる", "文化的文脈を完全に見逃す", "ギャル語やブランド名を扱えない", "歴史的分析やファッションの内訳がない"] },
        translator: { title: "翻訳者を雇う", points: ["見開き1ページあたり5,000〜20,000円", "文化的専門知識が必要（追加コスト）", "結果が出るまで数日〜数週間", "研究用の構造化データがない"] },
        pictures: { title: "写真を見るだけ", points: ["ストーリー、インタビュー、アドバイス欄を見逃す", "商品説明や価格を理解できない", "スタイルが重要だった理由の文脈を失う", "特定の内容を引用・参照できない"] },
        gyaruscan: { title: "GyaruScan", points: ["スキャンあたり2〜5分", "文化分析を含む", "ファッションの内訳が自動", "研究レベルの引用生成", "現代のブランド同等品を提供", "日本の雑誌専用に構築"] }
      },
      stats: {
        title: "数字で見るGYARUSCAN",
        items: [
          { value: "200+", label: "解読済みページ (早期アクセス)" },
          { value: "4", label: "対応言語 (EN, ES, FR, KR)" },
          { value: "平成–令和", label: "対象年代" },
          { value: "プライベートベータ", label: "限定アクセス" }
        ]
      },
      urgency: {
        title: "なぜ今、この作業が必要なのか",
        tagline: "私たちは物理的な劣化、記憶の喪失、そして歴史修正主義と競争しています。",
        magazines: { title: "消えゆくメディア", desc: "2000〜2010年の物理的なギャル雑誌は劣化しています。紙は黄ばみ、装丁は割れ、色は褪せています。", points: ["egg: 2014年休刊", "Popteenギャル時代: 2012年終了", "希少性: 高"], footer: "状態: 危機的劣化" },
        people: { title: "薄れゆく記憶", desc: "ギャル文化を生きた女性たちは現在30代、40代です。象徴的なモデルは引退しました。直接の記憶は薄れています。", points: ["モデルの引退", "店舗の閉鎖", "文脈の喪失"], footer: "状態: 不可逆的" },
        revival: { title: "表面的なリバイバル", desc: "Z世代はTikTokでギャルを発見していますが、情報源がないため、歴史はファストファッションの美学として書き換えられています。", points: ["TikTokトレンド", "SHEINのコピー", "歴史の書き換え"], footer: "状態: 歪曲のリスク" },
        gatekeeping: { title: "進行中のゲートキーピング", desc: "毎日、誰かがアクセスできないために「本物の」ギャルではないと言われています。", points: ["エリート主義", "言語の壁", "悪意ある行為者"], footer: "状態: 進行中の害" }
      },
      cta: {
        action: "アクションが必要です",
        title: "解決策の一部になる",
        btn1: "雑誌を翻訳する",
        btn2: "研究を読む",
        btn3: "ムーブメントに参加",
        quote: "問いは「なぜ今か？」ではありません。「待ちすぎたらどうなるか？」です。"
      },
      pricing: {
        title: "料金プラン",
        desc: "クレジットシステムを採用しているため、使用しないサブスクリプションにお金を払うことはありません。クレジットに有効期限はありません。",
        disclaimer: "GyaruScanは、大量のスクレイピングではなく、研究、記録、文化調査のために設計されています。",
        free: { title: "フリープラン", price: "¥0", sub: "カジュアルな閲覧向け", features: ["週3回スキャン", "アーカイブブリーフィング込み", "透かし入りエクスポート", "スキャン履歴なし"] },
        credits: { title: "クレジットパック", sub: "一度払えば永久に有効。全機能を開放。", pack1: "スターター", pack2: "スタンダード", pack3: "プロ", pack4: "アーカイブ", btn: "クレジットを購入" }
      },
      faq: [
        { q: "クレジットパックの仕組みは？", a: "クレジットは一度きりの購入で、有効期限はありません。1クレジット＝雑誌1ページの翻訳です。今日でも来年でも、好きな時に使えます。" },
        { q: "「アーカイブブリーフィング」とは？", a: "ページの雰囲気、主要トレンド、文化的背景を10段階評価で要約する独自のAI分析です。テキストを読む前に内容の全体像を把握できます。" },
        { q: "フリープランでは何ができますか？", a: "週に3回まで無料でスキャンできます。完全なアーカイブブリーフィングと翻訳を利用できますが、エクスポートには透かしが入り、スキャン履歴は保存されません。" },
        { q: "商用利用は可能ですか？", a: "標準利用規約は個人的な研究とアーカイブを目的としています。出版物などで翻訳を使用する必要がある場合は、商用ライセンスについてお問い合わせください。" }
      ]
    },
    ES: {
      hero: {
        system: "Sistema En Línea v1.0",
        title: "Lee revistas gyaru japonesas como fuentes primarias.",
        desc: "GyaruScan es una interfaz de archivo que presenta páginas originales junto con traducción, contexto cultural y análisis estilístico, en una sola pantalla.",
        btnPrimary: "Iniciar escaneo",
        btnSecondary: "Cómo funciona"
      },
      benefits: {
        title: "LO QUE OBTIENES CON CADA ESCANEO",
        context: { title: "ENTENDER EL CONTEXTO", desc: "No solo palabras: referencias culturales, jerga y significados específicos de la época explicados en profundidad. Entiende por qué el 'gan-meku' lo era todo en 2006." },
        decode: { title: "DECODIFICAR EL ESTILO", desc: "Desglose de atuendos identificando marcas, técnicas de estilo y equivalentes modernos. Encuentra el Alba Rosa de hoy o recrea esa coordinación de 2005." },
        history: { title: "DESCUBRIR LA HISTORIA", desc: "Cada escaneo incluye contexto histórico: cuándo alcanzó su punto máximo este estilo, quién lo influyó, cómo evolucionó. Convierte las revistas en líneas de tiempo." },
        cite: { title: "CITAR CON CONFIANZA", desc: "Genera citas de grado de investigación y datos estructurados. Perfecto para tesis, artículos o simplemente para saber que tienes los datos correctos." },
        preserve: { title: "PRESERVAR LOS DETALLES", desc: "Extrae módulos de moda, menciones de marca, perfiles de modelos y perspectivas culturales que tomarían horas investigar manualmente." }
      },
      comparison: {
        title: "¿POR QUÉ NO SOLO USAR...",
        google: { title: "¿Google Translate?", points: ["Se rompe con los diseños de revistas", "Pierde completamente el contexto cultural", "No puede manejar la jerga gyaru o nombres de marcas", "Sin análisis histórico o desglose de moda"] },
        translator: { title: "¿Contratar un Traductor?", points: ["$50-200 por página doble", "Aún necesitas experiencia cultural (costo extra)", "Espera días o semanas para resultados", "Sin salida estructurada para investigación"] },
        pictures: { title: "¿Solo Mirar Fotos?", points: ["Pierdes las historias, entrevistas, columnas de consejos", "No puedes entender descripciones de productos o precios", "Pierdes el contexto de por qué importaban los estilos", "No puedes citar o referenciar contenido específico"] },
        gyaruscan: { title: "GyaruScan", points: ["2-5 minutos por escaneo", "Análisis cultural incluido", "Desglose de moda automático", "Citas de investigación generadas", "Equivalentes de marcas modernas", "Construido específicamente para revistas japonesas"] }
      },
      stats: {
        title: "GYARUSCAN EN NÚMEROS",
        items: [
          { value: "200+", label: "Páginas Decodificadas" },
          { value: "4", label: "Idiomas (EN, ES, FR, KR)" },
          { value: "Heisei–Reiwa", label: "Enfoque de Era" },
          { value: "Beta Privada", label: "Acceso Limitado" }
        ]
      },
      urgency: {
        title: "Por Qué Este Trabajo No Puede Esperar",
        tagline: "Estamos compitiendo contra el deterioro físico, la pérdida de memoria y el revisionismo histórico.",
        magazines: { title: "MEDIOS QUE DESAPARECEN", desc: "Las revistas físicas gyaru de 2000-2010 se están degradando. El papel amarillea. Las encuadernaciones se rompen. Los colores se desvanecen.", points: ["Egg: Cesó 2014", "Era Popteen: Terminó 2012", "Escasez: Alta"], footer: "Estado: Deterioro Crítico" },
        people: { title: "MEMORIA QUE SE DESVANECE", desc: "Las mujeres que vivieron la cultura gyaru tienen ahora 30 y 40 años. Modelos icónicas se han retirado. Las memorias de primera mano se están desvaneciendo.", points: ["Retiros de Modelos", "Cierre de Tiendas", "Pérdida de Contexto"], footer: "Estado: Irreversible" },
        revival: { title: "RENACIMIENTO SUPERFICIAL", desc: "La Generación Z está descubriendo el gyaru a través de TikTok, pero sin fuentes, la historia se está reescribiendo como estética de moda rápida.", points: ["Tendencias TikTok", "Copias SHEIN", "Reescritura Histórica"], footer: "Estado: Riesgo de Distorsión" },
        gatekeeping: { title: "GATEKEEPING ACTIVO", desc: "Cada día, a alguien se le dice que no es una 'verdadera' gyaru porque carece de acceso a fuentes que están bloqueadas por barreras idiomáticas.", points: ["Elitismo", "Barreras de Idioma", "Malos Actores"], footer: "Estado: Daño Continuo" }
      },
      cta: {
        action: "ACCIÓN REQUERIDA",
        title: "SÉ PARTE DE LA SOLUCIÓN",
        btn1: "Traduce Tus Revistas",
        btn2: "Lee Nuestra Investigación",
        btn3: "Únete al Movimiento",
        quote: "La pregunta no es \"¿por qué ahora?\" La pregunta es: \"¿Qué pasa si esperamos demasiado?\""
      },
      pricing: {
        title: "Precios",
        desc: "Usamos un sistema de créditos para que nunca pagues por una suscripción que no usas. Los créditos nunca caducan.",
        disclaimer: "GyaruScan está diseñado para el estudio, la documentación y la investigación cultural, no para el raspado masivo.",
        free: { title: "Nivel Gratuito", price: "$0", sub: "Para navegación casual", features: ["3 Escaneos / semana", "Informe de Archivo incluido", "Exportaciones con marca de agua", "Sin historial de escaneos"] },
        credits: { title: "Paquetes de Créditos", sub: "Paga una vez, mantén para siempre. Desbloquea todas las funciones.", pack1: "Inicial", pack2: "Estándar", pack3: "Pro", pack4: "Archivo", btn: "Comprar Créditos" }
      },
      faq: [
        { q: "¿Cómo funcionan los paquetes de créditos?", a: "Los créditos son una compra única y nunca caducan. 1 crédito = traducción de 1 página de revista. Puedes usarlos cuando quieras, ya sea hoy o el próximo año." },
        { q: "¿Qué es el 'Informe de Archivo'?", a: "Es nuestro análisis exclusivo de IA que resume la vibra de la página, tendencias clave y contexto cultural en un formato de escala 10/10, dándote una instantánea del contenido antes de leer el texto." },
        { q: "¿Qué sucede en el Nivel Gratuito?", a: "Obtienes 3 escaneos por semana gratis. Obtienes el Informe de Archivo completo y la traducción, pero las exportaciones tienen marca de agua y no almacenamos tu historial de escaneos." },
        { q: "¿Puedo usar esto para trabajo comercial?", a: "Nuestros términos estándar son para investigación personal y archivo. Si necesitas usar traducciones para publicaciones comerciales, contáctanos para una licencia comercial." }
      ]
    }
  };

  const t = translations[language];

  // Helper to map FAQ data
  const faqData = t.faq.map(item => ({ question: item.q, answer: item.a }));

  return (
    <div className="bg-white">
      
      {/* SECTION A: HERO */}
      <section className="py-24 px-6 md:px-12 border-b border-black bg-gal-gray relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
           <div 
             className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-gradient-to-br from-gal-pink/5 to-transparent rounded-full blur-[80px]"
             style={{ transform: `translateY(${scrollY * 0.2}px)` }}
           ></div>
           <div 
             className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/5 to-transparent rounded-full blur-[60px]"
             style={{ transform: `translateY(${scrollY * 0.15}px)` }}
           ></div>
           <div 
             className="absolute inset-0 opacity-[0.03]" 
             style={{ 
                backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
                backgroundSize: '32px 32px',
                transform: `translateY(${scrollY * 0.1}px)` 
             }}
           ></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
           <div className="order-2 lg:order-1 flex flex-col items-center text-center lg:items-center">
              <div className="inline-flex items-center gap-2 bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                {t.hero.system}
              </div>
              <h1 className="font-serif text-5xl md:text-7xl leading-[0.9] mb-6 animate-[fadeIn_0.8s_ease-out]">
                GYARUSCAN
              </h1>
              
              {/* New Headline */}
              <h2 className="font-sans font-bold uppercase tracking-widest text-lg md:text-xl text-gray-900 mb-6 max-w-lg">
                 {t.hero.title}
              </h2>
              
              {/* New Subhead */}
              <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed animate-[fadeIn_0.8s_ease-out_0.2s_both]">
                {t.hero.desc}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-[fadeIn_0.8s_ease-out_0.4s_both]">
                 <Button variant="primary" className="h-14 px-8 shadow-lg shadow-gal-pink/20 hover:shadow-gal-pink/40">
                   {t.hero.btnPrimary}
                 </Button>
                 <a href="#how-it-works" className="h-14 flex items-center justify-center px-8 border border-black bg-transparent hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-widest uppercase">
                   {t.hero.btnSecondary}
                 </a>
              </div>
           </div>
           
           <div className="order-1 lg:order-2 relative animate-[fadeIn_1s_ease-out_0.4s_both]">
              <div 
                  className="absolute inset-0 bg-gal-pink/20 transform translate-x-4 translate-y-4 border border-black transition-transform will-change-transform"
                  style={{ transform: `translate(${16 + scrollY * 0.05}px, ${16 + scrollY * 0.05}px)` }}
              ></div>
              <ComparisonSlider />
           </div>
        </div>
      </section>

      {/* TECHNICAL SPECS TICKER */}
      <div className="bg-black text-white py-3 border-y border-white/10 overflow-hidden relative z-20">
         <div className="flex gap-12 animate-marquee whitespace-nowrap text-xs font-mono uppercase tracking-widest opacity-80">
            {[...Array(6)].map((_, i) => (
                <React.Fragment key={i}>
                    <span className="flex items-center gap-2"><ScanLine size={12} className="text-gal-pink" /> Max Res: 8K/600DPI</span>
                    <span className="flex items-center gap-2"><Languages size={12} className="text-gal-pink" /> Engine: GDL-JP-v2</span>
                    <span className="flex items-center gap-2"><Cpu size={12} className="text-gal-pink" /> Processing: &lt; 4.2s</span>
                    <span className="flex items-center gap-2"><Zap size={12} className="text-gal-pink" /> Status: Operational</span>
                </React.Fragment>
            ))}
         </div>
      </div>

      {/* SECTION B: BENEFITS */}
      <section id="how-it-works" className="py-24 px-6 md:px-12 border-b border-black bg-white">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-16">
              <span className="text-gal-pink font-bold uppercase tracking-widest text-xs mb-2 block">Value Proposition</span>
              <h2 className="font-serif text-4xl">{t.benefits.title}</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                  { icon: Languages, title: t.benefits.context.title, desc: t.benefits.context.desc },
                  { icon: Zap, title: t.benefits.decode.title, desc: t.benefits.decode.desc },
                  { icon: History, title: t.benefits.history.title, desc: t.benefits.history.desc },
                  { icon: Quote, title: t.benefits.cite.title, desc: t.benefits.cite.desc },
                  { icon: Layers, title: t.benefits.preserve.title, desc: t.benefits.preserve.desc, full: true },
              ].map((item, i) => (
                  <div key={i} className={`p-8 border border-gray-200 hover:border-black transition-all hover:shadow-[8px_8px_0px_0px_rgba(255,20,147,1)] group ${item.full ? 'lg:col-span-2' : ''}`}>
                    <div className="w-12 h-12 bg-gal-pink/10 text-gal-pink flex items-center justify-center mb-6 group-hover:bg-gal-pink group-hover:text-white transition-colors">
                        <item.icon size={24} />
                    </div>
                    <h3 className="font-bold uppercase tracking-widest mb-3 text-sm">✦ {item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* SECTION C: COMPARISON */}
      <section className="py-24 px-6 md:px-12 bg-gray-50 border-b border-black">
         <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-3xl mb-12 text-center">{t.comparison.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { data: t.comparison.google, icon: X, color: 'text-red-500', hover: 'hover:border-gray-400', bg: 'bg-white' },
                    { data: t.comparison.translator, icon: X, color: 'text-red-500', hover: 'hover:border-gray-400', bg: 'bg-white' },
                    { data: t.comparison.pictures, icon: X, color: 'text-red-500', hover: 'hover:border-gray-400', bg: 'bg-white' },
                    { data: t.comparison.gyaruscan, icon: Check, color: 'text-green-400', hover: '', bg: 'bg-black text-white border-gal-pink shadow-xl transform md:scale-105 z-10', highlight: true }
                ].map((card, i) => (
                    <div key={i} className={`${card.bg} p-8 border border-gray-200 ${card.hover} transition-colors relative`}>
                        {card.highlight && <div className="absolute top-0 right-0 bg-gal-pink text-white text-[10px] font-bold px-2 py-1 uppercase">Recommended</div>}
                        <h3 className={`font-bold text-lg mb-4 pb-2 border-b ${card.highlight ? 'border-gray-800 text-gal-pink' : 'border-gray-100'} flex items-center gap-2`}>
                             {card.highlight && <Check size={20} />} {card.data.title}
                        </h3>
                        <ul className={`space-y-3 text-sm ${card.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                            {card.data.points.map((pt, j) => (
                                <li key={j} className="flex items-start gap-2">
                                    <card.icon size={16} className={`${card.color} mt-0.5 shrink-0`} />
                                    {pt}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* SECTION: STATS BLOCK */}
      <section className="bg-gal-black text-white py-20 border-b border-black relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="h-px w-full bg-white/20 mb-12"></div>
              <div className="text-center mb-16">
                  <h2 className="font-mono text-gal-pink font-bold tracking-[0.2em] uppercase text-sm">
                      {t.stats.title}
                  </h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                  {t.stats.items.map((stat, index) => (
                      <div key={index} className="flex flex-col items-center group cursor-default">
                          <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 group-hover:text-gal-pink transition-colors duration-300">
                              {stat.value}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">
                              {stat.label}
                          </span>
                      </div>
                  ))}
              </div>
              <div className="h-px w-full bg-white/20 mt-12"></div>
          </div>
      </section>

      {/* SECTION: URGENCY / WHY NOW */}
      <section className="py-24 px-6 md:px-12 bg-white border-b border-black relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }}></div>

        <div className="max-w-6xl mx-auto relative z-10">
            <ScrollReveal>
                <div className="text-center mb-20">
                    <div className="inline-flex items-center justify-center gap-2 bg-gal-coral text-white text-[10px] font-bold px-4 py-1.5 uppercase tracking-widest mb-6 animate-pulse rounded-full">
                         <Siren size={14} /> System Alert: Cultural Erosion Detected
                    </div>
                    <h2 className="font-serif text-4xl md:text-6xl uppercase leading-[0.9] mb-6">
                        Why This Work <br/>
                        <span className="text-gal-coral italic">Cannot Wait</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-gray-500 text-lg font-serif italic">
                        {t.urgency.tagline}
                    </p>
                </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                {[
                    { data: t.urgency.magazines, icon: FileWarning, color: 'gal-coral' },
                    { data: t.urgency.people, icon: Hourglass, color: 'gal-pink' },
                    { data: t.urgency.revival, icon: RefreshCw, color: 'gal-purple' },
                    { data: t.urgency.gatekeeping, icon: Unlock, color: 'gal-coral' }
                ].map((item, i) => (
                    <ScrollReveal key={i} delay={i * 100}>
                        <div className="border-2 border-black bg-white p-8 hover:shadow-[12px_12px_0px_0px_rgba(255,71,87,1)] transition-all duration-300 relative group h-full flex flex-col hover:-translate-y-1">
                            {/* Priority Badge */}
                            <div className="absolute top-4 right-4 bg-black text-white text-[9px] font-bold px-2 py-1 uppercase opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                                Priority: High
                            </div>
                            
                            <div className="flex items-start gap-4 mb-6">
                                <div className={`p-3 bg-${item.color === 'gal-coral' ? 'red-50' : item.color === 'gal-pink' ? 'pink-50' : 'purple-50'} text-${item.color} border border-${item.color} rounded-lg`}>
                                    <item.icon size={28} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl uppercase leading-tight mb-2 font-mono tracking-tight">{item.data.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.data.desc}</p>
                                </div>
                            </div>

                            <div className="space-y-2 mb-8 flex-grow border-l-2 border-gray-100 pl-4 py-2">
                                {item.data.points.map((pt, j) => (
                                    <div key={j} className="flex items-start gap-2 text-xs font-mono text-gray-500">
                                        <span className={`text-${item.color}`}>➜</span>
                                        <span className="uppercase tracking-wide">{pt}</span>
                                    </div>
                                ))}
                            </div>

                            <div className={`mt-auto pt-4 border-t border-dashed border-gray-200 text-[10px] font-bold uppercase tracking-widest text-${item.color} flex items-center gap-2`}>
                                <div className={`w-2 h-2 rounded-full bg-${item.color} animate-pulse`}></div>
                                {item.data.footer}
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>

            <ScrollReveal delay={400}>
                <div className="border-t-2 border-black pt-16 text-center relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6">
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-gray-400">{t.cta.action}</span>
                    </div>

                    <h3 className="font-serif text-4xl md:text-5xl mb-12">{t.cta.title}</h3>
                    
                    <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
                        <Button variant="primary" className="bg-black text-white hover:bg-gal-pink hover:border-gal-pink border-black h-16 px-8 shadow-[8px_8px_0px_0px_rgba(255,20,147,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                            {t.cta.btn1} <ArrowRight size={16} className="ml-2" />
                        </Button>
                        <Button variant="outline" className="border-black hover:bg-black hover:text-white h-16 px-8">
                            {t.cta.btn2} <ArrowRight size={16} className="ml-2" />
                        </Button>
                        <Button variant="outline" className="border-black hover:bg-black hover:text-white h-16 px-8">
                            {t.cta.btn3} <ArrowRight size={16} className="ml-2" />
                        </Button>
                    </div>
                    
                    <div className="inline-block bg-white border-2 border-black px-8 py-4 font-mono text-[10px] md:text-xs uppercase tracking-widest shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300">
                        <span className="text-gray-500">Started:</span> <span className="text-black font-bold mr-6">Oct 2025</span>
                        <span className="text-gray-500">Scans:</span> <span className="text-black font-bold mr-6">2,847</span>
                        <span className="text-gray-500">Countries:</span> <span className="text-black font-bold">47</span>
                    </div>
                    
                    <p className="mt-16 font-serif italic text-3xl md:text-4xl text-gray-400 max-w-2xl mx-auto leading-tight">
                        {t.cta.quote}
                    </p>
                </div>
            </ScrollReveal>
        </div>
      </section>

      {/* SECTION D: PRICING */}
      <section className="py-24 px-6 md:px-12 bg-gal-gray border-b border-black" id="pricing">
         <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-5xl text-center mb-6">{t.pricing.title}</h2>
            <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
               {t.pricing.desc}
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
               
               {/* Free Tier */}
               <div className="bg-white border border-gray-300 p-8 flex flex-col">
                  <div className="mb-8">
                     <h3 className="text-lg font-bold uppercase tracking-widest mb-2 text-gray-500">{t.pricing.free.title}</h3>
                     <div className="text-4xl font-serif font-bold">{t.pricing.free.price}</div>
                     <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest">{t.pricing.free.sub}</p>
                  </div>
                  <ul className="space-y-4 mb-8 text-sm flex-1">
                     {t.pricing.free.features.map((f, i) => (
                         <li key={i} className="flex items-center gap-3"><Check size={16} /> {f}</li>
                     ))}
                  </ul>

                  <div className="bg-gal-pink/5 border border-gal-pink p-4 mb-6">
                      <p className="text-xs text-gal-pink font-bold uppercase tracking-widest mb-1">Want more?</p>
                      <p className="text-xs leading-tight">
                          Subscribe to <span className="font-bold underline">Gal Data Press</span> for <span className="font-bold text-gal-pink">+3 extra scans/mo</span>.
                      </p>
                  </div>

                  <div className="mt-auto">
                     <Button variant="outline" fullWidth>Start Free</Button>
                  </div>
               </div>

               {/* Credit Packs */}
               <div className="lg:col-span-2 bg-black text-white p-1 md:p-8 relative">
                  <div className="absolute top-0 right-0 bg-gal-pink text-white text-xs font-bold uppercase px-4 py-2 tracking-widest transform translate-x-2 -translate-y-2 shadow-lg">
                     Most Popular
                  </div>
                  
                  <div className="bg-gray-900 p-6 md:p-8 h-full flex flex-col">
                      <div className="mb-8 border-b border-gray-800 pb-8">
                         <h3 className="text-lg font-bold uppercase tracking-widest mb-2 text-gal-pink">{t.pricing.credits.title}</h3>
                         <p className="text-gray-400 text-sm">{t.pricing.credits.sub}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                         {[
                             { name: t.pricing.credits.pack1, price: "$8", scans: "25", pp: "$0.32" },
                             { name: t.pricing.credits.pack2, price: "$18", scans: "60", pp: "$0.30" },
                             { name: t.pricing.credits.pack3, price: "$32", scans: "120", pp: "$0.27" },
                             { name: t.pricing.credits.pack4, price: "$60", scans: "250", pp: "$0.24" }
                         ].map((pack, i) => {
                             const isSelected = selectedPack === i;
                             return (
                             <div 
                                key={i} 
                                onClick={() => setSelectedPack(i)}
                                className={`border ${isSelected ? 'border-gal-pink bg-gal-pink/10' : 'border-gray-700 hover:border-gray-500'} p-4 cursor-pointer relative group transition-colors`}
                             >
                                {isSelected && <div className="absolute top-2 right-2 w-2 h-2 bg-gal-pink rounded-full"></div>}
                                <div className="flex justify-between items-center mb-2">
                                   <span className="font-serif text-xl">{pack.name}</span>
                                   <span className="font-bold text-2xl">{pack.price}</span>
                                </div>
                                <div className={`${isSelected ? 'text-gray-300' : 'text-gray-400'} text-sm mb-2`}>{pack.scans} Scans</div>
                                <div className={`text-[10px] uppercase tracking-widest ${isSelected ? 'text-gal-pink' : 'text-gray-600 group-hover:text-gal-pink'}`}>{pack.pp} / scan</div>
                             </div>
                             );
                         })}
                      </div>

                      <div className="mt-auto">
                         <div className="text-sm text-gray-400 mb-6 flex flex-wrap gap-4">
                            <span className="flex items-center gap-2"><Check size={14} className="text-gal-pink"/> Full Translation</span>
                            <span className="flex items-center gap-2"><Check size={14} className="text-gal-pink"/> Clean Exports</span>
                            <span className="flex items-center gap-2"><Check size={14} className="text-gal-pink"/> Scan History</span>
                            <span className="flex items-center gap-2"><Check size={14} className="text-gal-pink"/> Never Expire</span>
                         </div>
                         <Button variant="primary" fullWidth className="bg-white text-black hover:bg-gray-200 border-white">
                            {t.pricing.credits.btn}
                         </Button>
                         <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-6 text-center opacity-80 border-t border-gray-800 pt-4">
                             {t.pricing.disclaimer}
                         </p>
                      </div>
                  </div>
               </div>

            </div>
         </div>
      </section>

      {/* SECTION F: FAQ */}
      <section className="py-24 bg-white">
         <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-serif text-3xl text-center mb-12">FAQ</h2>
            <Accordion items={faqData} />
         </div>
      </section>

    </div>
  );
};

export default GyaruScan;