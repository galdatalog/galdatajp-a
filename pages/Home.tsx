
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scan, Globe, Award, TrendingUp } from 'lucide-react';
import Button from '../components/Button';
import { useLanguage } from '../contexts/LanguageContext';
import { posts } from '../data/posts';

const Home: React.FC = () => {
  const { language } = useLanguage();
  const lang = language;

  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target to 15 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 15);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  // Sort posts dynamically: Newest first
  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => b.id - a.id);
  }, []);

  const featuredPost = sortedPosts[0];
  const recentPosts = sortedPosts.slice(1, 4);

  // Content Dictionary with JP and ES Support
  const content = {
    hero: {
      waitlistLabel: { EN: "Join Waitlist", JP: "参加登録", ES: "Únete a la Lista de Espera" },
      titlePre: { 
        EN: "A research and development platform for studying, translating, and preserving", 
        JP: "日本ギャル文化を研究・翻訳・保存するための", 
        ES: "Una plataforma de I+D para estudiar, traducir y preservar" 
      },
      titleMain: { 
        EN: "Japanese gyaru culture", 
        JP: "研究開発プラットフォーム", 
        ES: "la cultura gyaru japonesa" 
      },
      desc: {
        EN: "Gal Data Labs is an independent research and development platform focused on the language, culture, and aesthetics of Japanese gyaru. The lab operates as a space for applied analysis, tool-building, and archival interpretation, approaching subcultural media as structured material rather than nostalgia or trend content.",
        JP: "Gal Data Labsは、日本のギャルの言語、文化、美学に焦点を当てた独立した研究開発プラットフォームです。当ラボは、サブカルチャーメディアをノスタルジアやトレンドコンテンツとしてではなく、構造化された資料として捉え、応用分析、ツール構築、アーカイブ解釈の場として運営されています。",
        ES: "Gal Data Labs es una plataforma independiente de investigación y desarrollo centrada en el lenguaje, la cultura y la estética del gyaru japonés. El laboratorio opera como un espacio para el análisis aplicado, la creación de herramientas y la interpretación de archivos, abordando los medios subculturales como material estructurado en lugar de contenido de nostalgia o tendencias."
      },
      btnWaitlist: { EN: "Join Waitlist", JP: "参加登録", ES: "Únete a la Lista de Espera" },
      btnMethodology: { EN: "Read Methodology", JP: "方法論を読む", ES: "Leer Metodología" }
    },
    recognition: {
      header: { EN: "RECOGNITION & SIGNALS", JP: "評価とシグナル", ES: "RECONOCIMIENTO Y SEÑALES" },
      sub: { EN: "A research practice in active development", JP: "活発に開発が進む研究実践", ES: "Una práctica de investigación en desarrollo activo" },
      items: [
        {
          title: { EN: "Victoria 147 – 2025 Finalist", JP: "Victoria 147 – 2025 ファイナリスト", ES: "Victoria 147 – 2025 Finalista" },
          desc: { EN: "Early-stage cultural innovation and research tooling", JP: "初期段階の文化イノベーションと研究ツール開発", ES: "Innovación cultural en etapa temprana y herramientas de investigación" }
        },
        {
          title: { EN: "POSiBLE – 2025 Semifinalist", JP: "POSiBLE – 2025 セミファイナリスト", ES: "POSiBLE – 2025 Semifinalista" },
          desc: { EN: "Selected for interdisciplinary cultural research potential", JP: "学際的な文化研究の可能性が評価され選出", ES: "Seleccionado por su potencial de investigación cultural interdisciplinaria" }
        },
        {
          title: { EN: "Invited to Pre-Seed Evaluation (a16z Talent Network)", JP: "プレシード評価への招待 (a16z Talent Network)", ES: "Invitación a Evaluación Pre-Seed (a16z Talent Network)" },
          desc: { EN: "Independent scouting based on cultural systems work", JP: "文化システムの研究に基づき、独自にスカウト", ES: "Reclutamiento independiente basado en el trabajo de sistemas culturales" }
        }
      ],
      footer: { EN: "Additional credentials available upon request.", JP: "その他の実績はリクエストに応じて提供可能です。", ES: "Credenciales adicionales disponibles bajo petición." }
    },
    whyExists: {
      label: { EN: "Why Gal Data Labs exists", JP: "Gal Data Labsが存在する理由", ES: "Por qué existe Gal Data Labs" },
      body: { 
        EN: "Gal Data Labs exists to build the research infrastructure that long-term cultural archives require.", 
        JP: "Gal Data Labsは、長期的な文化アーカイブが必要とする研究インフラを構築するために存在します。",
        ES: "Gal Data Labs existe para construir la infraestructura de investigación que requieren los archivos culturales a largo plazo."
      },
      tagline: {
        EN: "Before preservation comes methodology. Before authority comes rigor.",
        JP: "保存の前に方法論があり、権威の前に厳密さがあります。",
        ES: "Antes de la preservación viene la metodología. Antes de la autoridad viene el rigor."
      }
    },
    project: {
      label: { EN: "Current Project", JP: "現在のプロジェクト", ES: "Proyecto Actual" },
      experimentalNote: {
        EN: "GyaruScan is an experimental research tool developed by Gal Data Labs to support archival study, not trend replication.",
        JP: "GyaruScanは、トレンドの複製ではなく、アーカイブ研究を支援するためにGal Data Labsによって開発された実験的な研究ツールです。",
        ES: "GyaruScan es una herramienta de investigación experimental desarrollada por Gal Data Labs para apoyar el estudio de archivos, no la replicación de tendencias."
      },
      subLabel: { EN: "Visualizing the language and aesthetics of Gyaru magazines", JP: "ギャル雑誌の言語・文化・美意識を構造的に可視化する", ES: "Visualizando el lenguaje y la estética de las revistas Gyaru" },
      desc: {
        EN: "An interface for reading gyaru magazine pages as primary sources, presenting original Japanese alongside translation, cultural context, and stylistic analysis within a single screen.",
        JP: "ギャル雑誌のページを一次資料として読み解くためのインターフェース。オリジナルの日本語と翻訳、文化的背景、文体分析を単一の画面で提示します。",
        ES: "Una interfaz para leer páginas de revistas gyaru como fuentes primarias, presentando el japonés original junto con la traducción, el contexto cultural y el análisis estilístico en una sola pantalla."
      },
      status: {
        label: { EN: "Status", JP: "ステータス", ES: "Estado" },
        val: { EN: "IN DEVELOPMENT", JP: "開発中", ES: "EN DESARROLLO" }
      },
      access: {
        label: { EN: "Access", JP: "アクセス", ES: "Acceso" },
        val: { EN: "LIMITED — ", JP: "限定 — ", ES: "LIMITADO — " },
        valHighlight: { EN: "WAITLIST OPEN", JP: "ウェイティングリスト受付中", ES: "LISTA DE ESPERA ABIERTA" },
        btn: { EN: "JOIN WAITLIST", JP: "ウェイティングリストに参加", ES: "UNIRSE A LA LISTA" }
      }
    },
    research: {
      header: { EN: "RESEARCH", JP: "研究", ES: "INVESTIGACIÓN" },
      subheader: { EN: "Cultural infrastructure, built in public", JP: "公共の場で構築される文化インフラ", ES: "Infraestructura cultural, construida en público" },
      col1: {
        title: { EN: "PRIMARY SOURCES, UNLOCKED", JP: "一次資料の解放", ES: "FUENTES PRIMARIAS, DESBLOQUEADAS" },
        body: { 
            EN: "Japanese magazines were never inaccessible, just untranslated and context-locked.\n\nWe build tools that allow researchers, creators, and historians to work directly with original materials without flattening meaning or cultural nuance.", 
            JP: "日本の雑誌はアクセスできないのではなく、翻訳されず、文脈が閉ざされていたのです。\n\n私たちは、研究者、クリエイター、歴史家が、意味や文化的ニュアンスを平坦化することなく、オリジナルの資料を直接扱えるツールを構築しています。",
            ES: "Las revistas japonesas nunca fueron inaccesibles, solo no traducidas y bloqueadas por el contexto.\n\nConstruimos herramientas que permiten a investigadores, creadores e historiadores trabajar directamente con materiales originales sin aplanar el significado o el matiz cultural."
        },
        items: [
           { EN: "Language is no longer the barrier", JP: "言語はもはや障壁ではありません", ES: "El idioma ya no es la barrera" },
           { EN: "Context is preserved, not summarized away", JP: "文脈は要約されず、保存されます", ES: "El contexto se conserva, no se resume" },
           { EN: "Primary sources stay primary", JP: "一次資料は一次資料のままに", ES: "Las fuentes primarias siguen siendo primarias" }
        ]
      },
      col2: {
        title: { EN: "CULTURAL INTELLIGENCE, NOT CONTENT", JP: "コンテンツではなく、文化的インテリジェンス", ES: "INTELIGENCIA CULTURAL, NO CONTENIDO" },
        body: { 
            EN: "Gal Data Labs focuses on analysis, not aesthetics.\n\nWe experiment with methods for decoding:", 
            JP: "Gal Data Labsは美学ではなく分析に焦点を当てています。\n\n私たちは以下の解読方法を実験しています：",
            ES: "Gal Data Labs se centra en el análisis, no en la estética.\n\nExperimentamos con métodos para decodificar:"
        },
        list: [
           { EN: "visual language", JP: "視覚言語", ES: "lenguaje visual" },
           { EN: "subcultural signals", JP: "サブカルチャーのシグナル", ES: "señales subculturales" },
           { EN: "recurring motifs across eras", JP: "時代を超えて繰り返されるモチーフ", ES: "motivos recurrentes a través de las eras" },
           { EN: "shifts in identity, power, and presentation", JP: "アイデンティティ、権力、表現の変遷", ES: "cambios en identidad, poder y presentación" }
        ],
        footer: { EN: "This isn’t trend forecasting.\nIt’s cultural pattern recognition.", JP: "これはトレンド予測ではありません。\n文化的パターン認識です。", ES: "Esto no es pronóstico de tendencias.\nEs reconocimiento de patrones culturales." }
      },
      col3: {
        title: { EN: "RESEARCH AT THE SPEED OF CURIOSITY", JP: "好奇心のスピードでの研究", ES: "INVESTIGACIÓN A LA VELOCIDAD DE LA CURIOSIDAD" },
        body: { 
            EN: "What once required hours of manual translation, cross-referencing, and guesswork can now be explored in minutes.\n\nNot to replace human interpretation, but to free it.", 
            JP: "かつて数時間かかった手動翻訳、相互参照、推測が、今では数分で探索可能です。\n\n人間の解釈を置き換えるのではなく、解放するために。",
            ES: "Lo que antes requería horas de traducción manual, referencias cruzadas y conjeturas ahora se puede explorar en minutos.\n\nNo para reemplazar la interpretación humana, sino para liberarla."
        },
        items: [
           { EN: "Less logistics", JP: "ロジスティクスを減らす", ES: "Menos logística" },
           { EN: "More thinking", JP: "思考を増やす", ES: "Más pensamiento" },
           { EN: "Deeper questions, faster", JP: "より深い問いを、より速く", ES: "Preguntas más profundas, más rápido" }
        ]
      },
      btn: { EN: "Explore the Lab", JP: "ラボを探索する", ES: "Explorar el Laboratorio" }
    },
    engage: {
      title: { EN: "How to Engage", JP: "参加方法", ES: "Cómo Participar" },
      subtitle: { EN: "Gal Data Labs operates in phases. Public access is limited and intentional.", JP: "Gal Data Labsは段階的に運営されています。一般公開は限定的かつ意図的に行われます。", ES: "Gal Data Labs opera en fases. El acceso público es limitado e intencional." },
      step1: { EN: "Current projects are released selectively.", JP: "現在のプロジェクトは選択的に公開されます。", ES: "Los proyectos actuales se lanzan selectivamente." },
      step2: { EN: "Research findings surface through tools and editorial work.", JP: "研究成果はツールや編集作業を通じて表面化します。", ES: "Los hallazgos de investigación surgen a través de herramientas y trabajo editorial." },
      step3: { EN: "Collaborations are developed with contributors inside the gyaru scene.", JP: "コラボレーションは、ギャルシーン内部の貢献者と共に開発されます。", ES: "Las colaboraciones se desarrollan con contribuyentes dentro de la escena gyaru." }
    },
    manifesto: {
      title: { EN: "Primary Sources.", JP: "一次資料。", ES: "Fuentes Primarias." },
      subtitle: { EN: "No Gatekeepers.", JP: "ゲートキーパーなし。", ES: "Sin Guardianes." },
      desc: { 
        EN: "Gal Data Labs exists to democratize access to primary sources, preserve cultural artifacts, and support independent research—regardless of language, location, or background. We believe cultural engagement shouldn't be paywalled behind expensive imports or exclusive circles.",
        JP: "Gal Data Labsは、言語、場所、背景に関係なく、一次資料へのアクセスを民主化し、文化的遺物を保存し、独立した研究を支援するために存在します。文化的関与は、高価な輸入品や排他的なサークルの背後に壁を作られるべきではありません。",
        ES: "Gal Data Labs existe para democratizar el acceso a fuentes primarias, preservar artefactos culturales y apoyar la investigación independiente, independientemente del idioma, ubicación o antecedentes. Creemos que el compromiso cultural no debe estar oculto tras costosas importaciones o círculos exclusivos."
      },
      btn: { EN: "Read our mission", JP: "ミッションを読む", ES: "Leer nuestra misión" }
    },
    director: {
      label: { EN: "About the Director", JP: "ディレクターについて", ES: "Sobre el Director" },
      text: {
        EN: "Gal Data Labs is directed by an independent cultural researcher working at the intersection of Japanese subcultures, archival systems, and translation ethics.",
        JP: "Gal Data Labsは、日本のサブカルチャー、アーカイブシステム、翻訳倫理の交差点で活動する独立した文化研究者によって運営されています。",
        ES: "Gal Data Labs está dirigido por un investigador cultural independiente que trabaja en la intersección de las subculturas japonesas, los sistemas de archivo y la ética de la traducción."
      }
    },
    newsletter: {
      title: { EN: "Get +3 FREE Scans Monthly", JP: "毎月+3回の無料スキャンを入手", ES: "Obtén +3 Escaneos GRATIS Mensuales" },
      desc: { 
          EN: "Gal Data Press is a bi-weekly newsletter focused on Gyaru culture. While the waitlist is open, subscribe to the newsletter and get an automatic ", 
          JP: "Gal Data Pressはギャル文化に焦点を当てた隔週刊ニュースレターです。ウェイティングリスト公開中は、ニュースレターに登録すると自動的に", 
          ES: "Gal Data Press es un boletín quincenal centrado en la cultura Gyaru. Mientras la lista de espera está abierta, suscríbete al boletín y obtén automáticamente " 
      },
      descHighlight: { EN: "+7 free scans", JP: "+7回の無料スキャン", ES: "+7 escaneos gratis" },
      subLabel: { EN: "Join the Waitlist", JP: "ウェイティングリストに参加", ES: "Únete a la Lista de Espera" },
      btn: { EN: "SUBSCRIBE", JP: "登録する", ES: "SUSCRIBIRSE" }
    }
  };

  const t = (section: any) => section[lang];

  // Logic for animating words
  const renderAnimatedText = (text: string, baseDelay: number) => {
    const isJP = language === 'JP';
    const tokens = isJP ? text.split('') : text.split(' ');
    
    return tokens.map((token, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom -mb-1 pb-1">
        <span 
          className="inline-block opacity-0 animate-slide-up" 
          style={{ animationDelay: `${baseDelay + (i * 0.05)}s` }}
        >
          {token}{!isJP && '\u00A0'}
        </span>
      </span>
    ));
  };

  return (
    <div className="bg-white">
      
      {/* 
        SECTION A: HERO
      */}
      <section className="relative w-full min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-20 pb-20 border-b border-black bg-white overflow-hidden">
        {/* Subtle Background Collage */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="grid grid-cols-4 gap-4 w-[120%] -ml-10 -mt-10 transform -rotate-2">
                {[...Array(16)].map((_, i) => (
                    <div key={i} className="aspect-[3/4] bg-black/20"></div>
                ))}
            </div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
            <div className="mb-6">
                <span className="font-serif italic text-gal-pink text-xl block mb-2 tracking-widest">
                  {formatTime(timeLeft.days)} : {formatTime(timeLeft.hours)} : {formatTime(timeLeft.minutes)} : {formatTime(timeLeft.seconds)}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
                  {t(content.hero.waitlistLabel)}
                </span>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.1] text-gal-black mb-8 relative inline-block max-w-5xl">
                <span className="block text-sm md:text-base font-sans font-bold text-gray-400 uppercase tracking-widest mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    {language === 'JP' ? 'ガルデータラボ' : 'GAL DATA LABS'}
                </span>
                
                <div className="inline">
                  {renderAnimatedText(t(content.hero.titlePre), 0.5)}
                </div>
                
                {/* Visual line break for readability on desktop if needed */}
                <br className="hidden lg:inline" /> 
                
                <span className="italic text-gal-pink inline-block">
                   {renderAnimatedText(t(content.hero.titleMain), 0.5 + (t(content.hero.titlePre).split(' ').length * 0.05))}
                </span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '1.5s' }}>
                {t(content.hero.desc)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in" style={{ animationDelay: '1.8s' }}>
                <Link to="/gyaruscan">
                    <Button variant="primary" className="h-14 px-8 text-sm">
                        {t(content.hero.btnWaitlist)}
                    </Button>
                </Link>
                <Link to="/about">
                    <Button variant="outline" className="h-14 px-8 text-sm bg-white hover:bg-gray-50">
                        {t(content.hero.btnMethodology)}
                    </Button>
                </Link>
            </div>
        </div>
      </section>

      {/* 
        SECTION: RECOGNITION & SIGNALS
      */}
      <section className="border-b border-black bg-gray-50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gal-pink mb-3">
                        {t(content.recognition.header)}
                    </h2>
                    <p className="font-serif text-2xl md:text-3xl text-gal-black">
                        {t(content.recognition.sub)}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.recognition.items.map((item, i) => (
                    <div key={i} className="group border-t border-gray-300 pt-6 hover:border-gal-pink transition-colors duration-300">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-gal-pink transition-colors">
                            {t(item.title)}
                        </h3>
                        <p className="text-sm text-gray-600 font-mono leading-relaxed">
                            {t(item.desc)}
                        </p>
                    </div>
                ))}
            </div>
            
            <div className="mt-12 pt-6 border-t border-dashed border-gray-200">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center md:text-left">
                    {t(content.recognition.footer)}
                </p>
            </div>
        </div>
      </section>

      {/* 
        SECTION: WHY WE EXIST
      */}
      <section className="py-24 px-6 md:px-12 bg-white border-b border-black">
        <div className="max-w-4xl mx-auto text-center">
            <span className="text-gal-pink font-bold uppercase tracking-widest text-xs mb-4 block">
                {t(content.whyExists.label)}
            </span>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
                {t(content.whyExists.body)}
            </h2>
            <p className="font-mono text-xs md:text-sm text-gray-500 uppercase tracking-widest">
                {t(content.whyExists.tagline)}
            </p>
        </div>
      </section>

      {/* 
        SECTION B: CURRENT PROJECT (GyaruScan)
      */}
      <section 
        className="py-24 border-b border-black overflow-hidden relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/rd-d/ALs6j_GIw-eP6n1JY-oPv-5kYCwoAKr_aCPwB-YAON6p0jtMpcC8G4UvYerv7TPeUcodbh_P79gq9P5MnphI_yO2PNHLjTua0PK7l3zVvv3NC8x86bSc1UeFrhm8PUkBIfGYltcik65arOzAMp5UgKC-tN0SxhHVST3WrDaEnGcD_GguNWn_6atjPv0cTXNX53wKxlwPs_E2O8P58GX2bsQos-k8gTO2Vu2hvk6LyqYPexO6adJB-vobZepxRtcmQrw0r0NVrTeSUmfnzIIwlNeBWxbOEZPuyUCQ-FOMQWcVF1t8WyDCL5BDM8bZSPetyE6R44mTakwaT3CzXtMlbGtFYPTB7X7-PmN2iPqQgZwue-3wxV9pw-ubozZnwlr0d95prvXwU7yBTn4ee5GKCaGYZ5hIkHkWln31_Hn4p-mqfxex9mH2c1yd4vBb5QsPU9fXEycFDpFe23gCMUZPL2XhKYMtmvpxrKosZdyh64ZPSkNrMuix2xSABhvGGoV07MLWlGHUwpVlOGhn5-OG8L7-1gMBjykyslWG5m263oBZzKqfrvOWUjqmFnMO8S8jhnGXm64SfubfPv4AB_mXtj5k8t4ih1NRzSUelOLUU0IOlnatxkYcHHHN8t1kcU67yCdAZUJqPge_rCF9y-kp5_N_eCP4ezk96vry5Fvnt-Db2fGSnN5yEYrj5WztHDrpmx6dsmJprcm6llC7S5lIg9tMQ9ldf8JD6JKvlosub97CrSeEiD0JcQhg-Js4eRyjlgo1F8XjRxQ927uvI0vT--5nhm5XqMx4cT4kuYvtkl5YF5aGirzTsqNWqx-HSWWmIsDyUZ1my3gjKEISoDWW2AGdwU_PNL79-XkQzGoFJr8HHVZnLTA1-bCEZBBbKHSAcxwba0WwR4oCtBnBxOmhcP74ucDikLiq9PD4Axo-rjayGxLsBLRuASKNbID4ykneNxw-sQBfPvtXWFoZYA-4dCf1i9xSUrQVjc2CJjbFUO0tTg2870HgKXbgH11SO09Ho7KvcHdA-xDb1CG1ybF6ttHPhFpLnWkHuhFDGfwSQ1XXKCGrUh1mfbiFDDGBN6W8SE7DeQTvcFe-tvYWV-kUW1wNhuGF1E9jt_zbTNAmabu6NxpL1dVLejTXEX-ruB86BxNxXLT8riY3BnFsDT6_ZUP_HIeE=w2560-h1430?auditContext=forDisplay')" }}
      >
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center mb-16">
                 <span className="text-gal-pink font-bold uppercase tracking-widest text-xs mb-4 block">
                    {t(content.project.label)}
                 </span>
                 <h2 className="font-serif text-5xl md:text-7xl mb-6">
                    GyaruScan
                    <span className="block mt-2 text-lg font-sans text-gal-pink font-bold opacity-60">ギャルスキャン</span>
                 </h2>
                 <p className="text-sm font-medium text-gal-black mb-4 max-w-2xl mx-auto leading-relaxed italic">
                    {t(content.project.experimentalNote)}
                 </p>
                 <p className="text-gray-500 font-sans text-xs tracking-widest uppercase">
                    {t(content.project.subLabel)}
                 </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                
                {/* VISUAL COLUMN */}
                <div className="relative order-1 lg:order-2 lg:col-span-7">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-4 shadow-xl border border-gray-100 hidden md:block">
                        <ArrowRight className="text-gal-pink" size={32} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {/* Original Image */}
                        <div className="aspect-[9/16] bg-white shadow-lg border border-gray-200 p-2 rotate-[-2deg] transition-transform duration-500 hover:rotate-0 hover:z-10 relative">
                            <img src="https://lh3.googleusercontent.com/rd-d/ALs6j_EMhKaPRLD6JrG12OarGiewyCP_sU-XFR2_HXPxyGAiDJFmNTJeaTueENARVUCyesq5LyUG994_yhWD15ISwhH3NvRQTpztcFT1U_9lP_yWqpj_bT5gBW4Q-pcjvFWV-7ux61zzOYmjQqJDXYrsMXZ66plnm3k2_AJArkMcjsMHk46zn_aP8yEP6VCXvjuLaRC_l0nUoAFft0ysjOYBtqT0SQdeBoI3kB1kH0J5bm_sCI6tIIreH_erq4Fwe3sTEKVkDKtJKN8BNJ0RXFygbfRjQIfFnhb84KMUIrSfBnXQCmYAmaqeni1UbU3kPCdySDkNlKtgt0tIASeohejW734cQwBoSUKCmoHo6F4LxrsLVADf4yaUVrWLn5ZHnkpCWdASHjY760258_tg37Z7aPKCalT-MVqYtmkdL_mGnLaxScG465fo2id-eZKDJdSYBA1XtzyNIivhNaacaO4a3pqVideXfLIfsOOdMo8IckeZW115nfbdaQTvsIdrCxdms-W1Z89fWQXdPoCFQE67Lr7T4n7S9ZAdZC4cj9ZBLVot_YXkiXuIS2NBrJVL9PVxPhHTzDPrvGcyEts6B0WuUzcehZenNAHPP9DZ64ilrW60pOM6sxv5Ctf5wkZic3BobnGYuok7MLn2c7HB2P4zjZPafox2YJTbAZuJcOXRi0uePIuczjCph8_xS01uId2swixKy8OhzcqrbrlXVUFIqJyk8B_vd4IgnvDlbawAlWvXlfae9V5r6PKgW8jfv1gSTjyufdOUd5qo6l3eZVj_ZemRAE1flEQOF3tpprYUSOExbUeXYRikkySCQSCoVXJVeDKqlBSTSTBtHSK4hmmhUEVvueY7DWBWX2Vbl1ODcCyZuNgsPxnOeC-o7jqbnwYDVpPSsCuwds4owJMl5FvWkVJtxZdGgER9j6xbJOkONmkxQNg1Z7W8vsHDtf39w5pAm_-FHw21zGvD-CC8yIGaeAt8rb_7fTvRxBAo2bRfug1vFrtrf1XtSgyRrwJr2VHxUCayTTKj51dqq0aH4Vb7iJENibYJTislaof7qIk7o3HJzL2btXjt6omR8Plg3INdZc14Y1m7WapZ1l0ocyvkJ6KlVbMCU0QpKcPvdY2Rs3vtRldSMeOhKNSLPFcbgQE989B8L5CCouo7f9UZzsnqUCzs=w2560-h1430?auditContext=prefetch" alt="Original Scan" className="w-full h-full object-cover" />
                            <div className="absolute bottom-4 left-0 right-0 text-center">
                                <span className="bg-black text-white text-[10px] px-2 py-1 font-mono uppercase">Original Source</span>
                            </div>
                        </div>
                        
                        {/* ANALYSIS CARD */}
                        <div className="aspect-[9/16] bg-white shadow-2xl border border-gal-pink p-1 rotate-[2deg] overflow-hidden group hover:scale-[1.02] hover:rotate-0 hover:z-20 transition-all duration-500 relative">
                            {/* Scrollable Container */}
                            <div className="w-full h-full bg-gray-50/90 backdrop-blur-sm flex flex-col p-4 relative overflow-y-auto custom-scrollbar">
                                {/* Header */}
                                <div className="flex justify-between items-center border-b-2 border-gal-pink pb-2 mb-3 shrink-0 sticky top-0 bg-gray-50 z-10">
                                    <div>
                                        <span className="font-mono text-[10px] font-bold text-gal-black block">ARCHIVE_BRIEFING</span>
                                        <span className="font-mono text-[7px] text-gray-500 uppercase">Scan_ID: 0EKLA5A9Q</span>
                                    </div>
                                    <div className="bg-gal-pink text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider">
                                        Processed
                                    </div>
                                </div>

                                {/* Content Blocks */}
                                <div className="space-y-4 font-mono pb-8">
                                    {/* Identity */}
                                    <div>
                                            <span className="text-[7px] font-bold uppercase text-gray-400 block mb-1 tracking-widest">Subject Identity</span>
                                            <div className="text-[12px] font-bold leading-tight text-gal-black mb-2">THE AKUMA GYARU COMPLETE GUIDE</div>
                                            <div className="flex flex-wrap gap-1">
                                                <span className="bg-black text-white px-1.5 py-0.5 text-[7px] font-bold uppercase">#Tosaka_Hair</span>
                                                <span className="bg-black text-white px-1.5 py-0.5 text-[7px] font-bold uppercase">#Ero_Kakkoii</span>
                                                <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 text-[7px] font-bold uppercase">#Egg_Mag</span>
                                            </div>
                                    </div>

                                    {/* Hair/Salon Data Grid */}
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="bg-white border border-gray-200 p-2 shadow-sm">
                                            <span className="text-[6px] uppercase text-gray-400 block mb-0.5">Salon Data</span>
                                            <div className="text-[9px] font-bold">CARRY (Shibuya)</div>
                                            <div className="text-[7px] text-gray-600">Stylist: Koyanagi</div>
                                        </div>
                                         <div className="bg-white border border-gray-200 p-2 shadow-sm">
                                            <span className="text-[6px] uppercase text-gray-400 block mb-0.5">Hair Spec</span>
                                            <div className="text-[9px] font-bold">Orange Brown</div>
                                            <div className="text-[7px] text-gray-600">~60 Extensions</div>
                                        </div>
                                    </div>

                                    {/* Detected Items */}
                                    <div className="bg-white border-l-2 border-gal-pink p-2 shadow-sm">
                                        <span className="text-[7px] font-bold uppercase text-gray-400 block mb-1.5 tracking-widest">Detected Cosmetics</span>
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between items-center border-b border-dashed border-gray-100 pb-1">
                                                <span className="text-[8px] font-medium">KATE Glamtrick Eyes BK-1</span>
                                                <span className="text-[7px] bg-gal-pink/10 text-gal-pink px-1 rounded font-bold">98%</span>
                                            </div>
                                            <div className="flex justify-between items-center border-b border-dashed border-gray-100 pb-1">
                                                <span className="text-[8px] font-medium">Revlon ColorStay 101</span>
                                                <span className="text-[7px] bg-gal-pink/10 text-gal-pink px-1 rounded font-bold">94%</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[8px] font-medium">Grand Sanson Liner</span>
                                                <span className="text-[7px] bg-gray-100 text-gray-500 px-1 rounded font-bold">88%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Archive Term */}
                                    <div className="bg-gal-pink/5 p-2 border border-gal-pink/20">
                                        <span className="text-[7px] font-bold uppercase text-gal-pink block mb-1 tracking-widest">Archive Term: "TOSAKA"</span>
                                        <p className="text-[9px] leading-relaxed text-gray-800">
                                            <span className="font-bold">Lit. "Rooster Comb".</span> High-volume, backcombed pompadour symbolizing dominance. Essential for the "Bad Girl" aesthetic.
                                        </p>
                                    </div>

                                    {/* Summary Text */}
                                    <div className="bg-white border border-gray-100 p-2">
                                         <p className="text-[8px] leading-relaxed text-gray-700">
                                            This spread, featured in the egg September issue, details the complete hair and makeup transformation for achieving the 'Akuma Gyaru' (Bad Girl Gyaru) aesthetic, modeled by Erika Yukida (幸田えりか). The focus is twofold: mastering the gravity-defying, high-volume Tosaka (pompadour) hairstyle using backcombing and strategic pinning, and applying dramatic eye makeup characterized by heavy black liquid liner and dark shadows.
                                         </p>
                                    </div>

                                    {/* Key Takeaways */}
                                    <div>
                                        <span className="text-[7px] font-bold uppercase text-gal-pink block mb-1 tracking-widest">Key Takeaways</span>
                                        <ul className="space-y-1.5">
                                            <li className="flex gap-1.5 items-start">
                                                <span className="text-[6px] text-gal-pink mt-0.5">●</span>
                                                <p className="text-[8px] leading-relaxed text-gray-600">The Tosaka hairstyle requires backcombing and careful pinning to achieve maximum height and volume, symbolizing confidence and dominance.</p>
                                            </li>
                                            <li className="flex gap-1.5 items-start">
                                                 <span className="text-[6px] text-gal-pink mt-0.5">●</span>
                                                <p className="text-[8px] leading-relaxed text-gray-600">Dramatic Gyaru eye makeup relies on liquid liner to 'cut' the eye shape, creating a defined 'U' shape that extends past natural boundaries.</p>
                                            </li>
                                             <li className="flex gap-1.5 items-start">
                                                 <span className="text-[6px] text-gal-pink mt-0.5">●</span>
                                                <p className="text-[8px] leading-relaxed text-gray-600">The overall aesthetic emphasizes 'Ero-Kakkoii'—a blend of sexy maturity and rebellious coolness, specifically tailored for night outings.</p>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Cultural Context */}
                                    <div>
                                        <span className="text-[7px] font-bold uppercase text-gray-400 block mb-1 tracking-widest">Cultural Context</span>
                                        <p className="text-[8px] leading-relaxed border-l-2 border-black pl-2 text-gray-600">
                                            The 'U' shape eyeliner technique visually enlarges eyes to create the signature anime-like effect, extending past natural boundaries.
                                        </p>
                                    </div>

                                    {/* Translation Snippet */}
                                    <div className="mt-2 pt-2 border-t border-gray-200">
                                        <span className="text-[7px] uppercase text-gray-400 block mb-0.5 tracking-widest">Translation: Headline</span>
                                        <p className="text-[10px] font-serif italic text-gal-pink font-bold">
                                            "Tosaka & Volume for a Bad Girl Meow Meow"
                                        </p>
                                    </div>
                                </div>
                                
                                {/* Live Indicator */}
                                <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20 bg-white/80 px-2 py-1 rounded-full backdrop-blur">
                                     <span className="text-[6px] font-mono text-black uppercase font-bold">Live Analysis</span>
                                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                </div>
                            </div>
                            
                            {/* Card Footer */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gal-pink text-white text-[10px] py-1 text-center font-mono uppercase font-bold z-20">
                                Analysis Output Preview
                            </div>
                        </div>
                    </div>
                </div>

                {/* TEXT COLUMN */}
                <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left pt-12">
                    <p className="text-gray-800 text-lg md:text-xl leading-relaxed mb-10 font-serif">
                        {t(content.project.desc)}
                    </p>
                    
                    {/* Status Box - Compact & Animated */}
                    <div className="w-full max-w-sm border border-gal-pink bg-gal-pink/5 px-8 py-6 mb-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(255,20,147,1)] cursor-default bg-white">
                        <span className="block text-xs font-bold uppercase tracking-widest text-gal-pink mb-2">{t(content.project.status.label)}</span>
                        <span className="block font-serif text-xl mb-6">{t(content.project.status.val)}</span>
                        <span className="block text-xs font-bold uppercase tracking-widest text-gal-pink mb-2">{t(content.project.access.label)}</span>
                        <span className="block font-serif text-xl mb-6">
                          {t(content.project.access.val)}<span className="animate-pulse font-bold">{t(content.project.access.valHighlight)}</span>
                        </span>
                        
                        <Link to="/gyaruscan" className="block w-full">
                           <button className="w-full bg-gal-black text-white font-bold uppercase tracking-widest text-xs py-3 hover:bg-gal-pink transition-colors">
                              {t(content.project.access.btn)}
                           </button>
                        </Link>
                    </div>

                    <Link to="/gyaruscan">
                        <Button variant="primary" className="w-full md:w-auto px-12">
                            {t(content.hero.btnWaitlist)}
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
      </section>

      {/* 
        SECTION C: RESEARCH
      */}
      <section className="py-24 bg-white border-b border-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
                 <span className="text-gal-pink font-bold uppercase tracking-widest text-xs mb-2 block">
                    {t(content.research.header)}
                 </span>
                 <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-wide">
                    {t(content.research.subheader)}
                 </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-start">
                {/* Column 1 */}
                <div className="flex flex-col h-full space-y-6">
                    <h3 className="font-bold text-xl font-mono uppercase tracking-widest border-b border-black pb-4">
                       {t(content.research.col1.title)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                       {t(content.research.col1.body)}
                    </p>
                    <ul className="space-y-3 pt-2">
                      {content.research.col1.items.map((item, i) => (
                         <li key={i} className="text-sm flex gap-3 leading-relaxed font-bold">
                            <span className="text-gal-pink">→</span>
                            {t(item)}
                         </li>
                      ))}
                    </ul>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col h-full space-y-6">
                    <h3 className="font-bold text-xl font-mono uppercase tracking-widest border-b border-black pb-4">
                       {t(content.research.col2.title)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                       {t(content.research.col2.body)}
                    </p>
                    <ul className="space-y-2 border-l-2 border-gal-pink pl-4 my-2">
                       {content.research.col2.list.map((item, i) => (
                         <li key={i} className="text-sm font-serif italic text-gray-800">
                            {t(item)}
                         </li>
                       ))}
                    </ul>
                    <p className="text-sm font-bold uppercase tracking-widest text-gal-pink whitespace-pre-line">
                        {t(content.research.col2.footer)}
                    </p>
                </div>

                {/* Column 3 */}
                <div className="flex flex-col h-full space-y-6">
                    <h3 className="font-bold text-xl font-mono uppercase tracking-widest border-b border-black pb-4">
                       {t(content.research.col3.title)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                       {t(content.research.col3.body)}
                    </p>
                    <ul className="space-y-3 pt-2">
                      {content.research.col3.items.map((item, i) => (
                         <li key={i} className="text-sm flex gap-3 leading-relaxed font-bold">
                            <span className="text-gal-pink">→</span>
                            {t(item)}
                         </li>
                      ))}
                    </ul>
                </div>
            </div>
            
            <div className="text-center">
                <Link to="/about">
                    <Button variant="outline" className="border-black hover:bg-black hover:text-white px-8">
                        {t(content.research.btn)} <ArrowRight size={16} className="ml-2" />
                    </Button>
                </Link>
            </div>
        </div>
      </section>

      {/* 
        SECTION E: LATEST RESEARCH
      */}
      <section className="py-24 px-6 md:px-12 bg-white border-b border-black">
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                    <span className="text-gal-pink font-bold uppercase tracking-widest text-xs mb-2 block">
                      {language === 'JP' ? 'ジャーナルより' : language === 'ES' ? 'Del Diario' : 'From The Journal'}
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl">
                      {language === 'JP' ? '最新の研究' : language === 'ES' ? 'Investigación Reciente' : 'Latest Research'}
                    </h2>
                </div>
                <Link to="/blog" className="hidden md:flex items-center text-xs font-bold uppercase tracking-widest hover:text-gal-pink transition-colors mb-2">
                    {language === 'JP' ? 'すべての研究を見る' : language === 'ES' ? 'Ver Toda la Investigación' : 'View All Research'} <ArrowRight size={14} className="ml-2" />
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Featured Post (Dynamic Latest Post) */}
                {featuredPost && (
                <div className="lg:col-span-7 group cursor-pointer">
                    <Link to={featuredPost.link || '/blog'} className="block h-full">
                        <div className="aspect-video bg-gray-100 mb-6 overflow-hidden border border-black relative">
                             <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0" />
                             <div className="absolute top-0 left-0 bg-gal-pink text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2">
                                Featured Analysis
                             </div>
                        </div>
                        <div className="flex items-center gap-4 text-[10px] text-gray-400 mb-3 uppercase tracking-widest">
                            <span>Analysis</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span>{featuredPost.meta}</span>
                        </div>
                        <h3 className="font-serif text-3xl mb-3 leading-tight group-hover:text-gal-pink transition-colors">
                            {featuredPost.title}
                        </h3>
                        <p className="text-gray-600 mb-6 text-base leading-relaxed line-clamp-2">
                            {featuredPost.excerpt}
                        </p>
                        <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest border-b border-black pb-1 group-hover:text-gal-pink group-hover:border-gal-pink transition-colors">
                            Read Now
                        </span>
                    </Link>
                </div>
                )}

                {/* Recent Posts List (Dynamic Next 3 Posts) */}
                <div className="lg:col-span-5 flex flex-col gap-8">
                    {recentPosts.map((post) => (
                        <div key={post.id} className="flex gap-4 group cursor-pointer border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                            <Link to={post.link || '/blog'} className="flex gap-4 w-full">
                                <div className="w-24 h-24 shrink-0 border border-gray-200 overflow-hidden">
                                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0" />
                                </div>
                                <div className="flex flex-col justify-center">
                                    <div className="flex gap-2 mb-2">
                                        {post.tags && post.tags.map(tag => (
                                            <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-gal-pink transition-colors">{tag}</span>
                                        ))}
                                    </div>
                                    <h4 className="font-serif text-lg leading-snug group-hover:text-gal-pink transition-colors mb-1">
                                        {post.title}
                                    </h4>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 md:hidden text-center">
                <Link to="/blog">
                    <Button variant="outline" fullWidth>View All Research</Button>
                </Link>
            </div>
        </div>
      </section>

      {/* 
        SECTION D: HOW TO ENGAGE
      */}
      <section className="py-24 bg-white border-b border-black">
         <div className="max-w-4xl mx-auto px-6 text-center">
             <h2 className="font-serif text-4xl mb-6">{t(content.engage.title)}</h2>
             <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-12">{t(content.engage.subtitle)}</p>
             
             <p className="text-lg text-gray-600 mb-12">
                {t(content.engage.subtitle)}
             </p>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-12">
                 <div className="flex gap-4">
                     <span className="w-2 h-2 bg-gal-pink mt-2 shrink-0 rounded-full"></span>
                     <p className="text-sm text-gray-600">{t(content.engage.step1)}</p>
                 </div>
                 <div className="flex gap-4">
                     <span className="w-2 h-2 bg-gal-pink mt-2 shrink-0 rounded-full"></span>
                     <p className="text-sm text-gray-600">{t(content.engage.step2)}</p>
                 </div>
                 <div className="flex gap-4">
                     <span className="w-2 h-2 bg-gal-pink mt-2 shrink-0 rounded-full"></span>
                     <p className="text-sm text-gray-600">{t(content.engage.step3)}</p>
                 </div>
             </div>

             <p className="font-serif italic text-xl mb-8">
                 {language === 'JP' 
                    ? 'アクセスはウェイティングリストとGal Data Pressを通じて通知されます。' 
                    : language === 'ES' 
                        ? 'El acceso se anuncia a través de la lista de espera y Gal Data Press.'
                        : 'Access is announced through the waitlist and Gal Data Press.'}
             </p>
             
             <a href="mailto:contact@galdata.jp" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gal-pink hover:border-gal-pink transition-colors">
                 contact@galdata.jp
             </a>
         </div>
      </section>

      {/* 
        SECTION F: ANTI-GATEKEEPING STATEMENT
      */}
      <section className="py-24 px-6 md:px-12 bg-gal-black text-white border-b border-black">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1">
              <div className="w-12 h-1 bg-gal-pink mb-8"></div>
              <h2 className="font-serif text-5xl md:text-7xl leading-[0.9] tracking-tight mb-8">
                {t(content.manifesto.title)}<br/>
                <span className="text-gal-pink">{t(content.manifesto.subtitle)}</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-xl">
                 {t(content.manifesto.desc)}
              </p>
              <Link to="/about" className="group inline-flex items-center text-sm font-bold uppercase tracking-widest text-white hover:text-gal-pink transition-colors">
                  {t(content.manifesto.btn)} 
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
              </Link>
           </div>
           
           {/* Visual Element - Typographic Composition */}
           <div className="flex-1 w-full flex justify-center md:justify-end">
               <div className="relative w-64 h-64 md:w-80 md:h-80 border-2 border-white/20 rounded-full flex items-center justify-center animate-[spin_30s_linear_infinite]">
                   <div className="absolute inset-0 border-2 border-gal-pink/30 rounded-full transform scale-90"></div>
                   <div className="text-center">
                       <span className="block font-serif italic text-2xl">Gal Data</span>
                       <span className="block text-xs font-bold uppercase tracking-[0.3em] mt-1">Manifesto</span>
                   </div>
               </div>
           </div>
        </div>
      </section>

      {/* 
        SECTION: DIRECTOR FOOTNOTE
      */}
      <section className="py-16 px-6 md:px-12 bg-white border-b border-black">
        <div className="max-w-3xl mx-auto text-center">
            {/* Optional: Add label if needed, but text alone is restrained enough */}
             {/* <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
                {t(content.director.label)}
            </span> */}
             <p className="font-serif text-lg md:text-xl text-gray-600 leading-relaxed italic">
                {t(content.director.text)}
             </p>
        </div>
      </section>

      {/* 
        SECTION G: NEWSLETTER
      */}
      <section className="py-24 px-6 md:px-12 bg-gal-gray relative">
        <div className="max-w-4xl mx-auto bg-white border border-black shadow-[8px_8px_0px_0px_rgba(255,20,147,1)] relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black bg-gal-pink text-white">
                    <h3 className="font-serif text-4xl mb-4 italic">{t(content.newsletter.title)}</h3>
                    <p className="text-sm leading-relaxed opacity-90 mb-6">
                        {t(content.newsletter.desc)} <span className="font-bold underline">{t(content.newsletter.descHighlight)}</span> {language === 'JP' ? '無料！' : language === 'ES' ? 'GRATIS!' : 'per month for FREE!'}
                    </p>
                    <p className="text-[10px] opacity-75">
                        {language === 'JP' 
                           ? '* このオファーはGal Data Pressの購読中のみ有効です。' 
                           : language === 'ES'
                               ? '* Oferta válida solo mientras se mantenga la suscripción a Gal Data Press.'
                               : '* Offer only valid while maintaining a Gal Data Press subscription. Unsubscribing will result in offer becoming null and void.'}
                    </p>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center bg-white text-black">
                    <h4 className="font-bold uppercase tracking-widest text-sm mb-6">{t(content.newsletter.subLabel)}</h4>
                    <input 
                        type="email" 
                        placeholder={language === 'JP' ? 'メールアドレス' : language === 'ES' ? 'Correo Electrónico' : "Email Address"} 
                        className="w-full bg-white border border-black px-4 py-3 text-sm focus:outline-none focus:border-gal-pink mb-4"
                    />
                    <Button variant="primary" fullWidth className="bg-black text-white hover:bg-gray-800">
                        {t(content.newsletter.btn)}
                    </Button>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
