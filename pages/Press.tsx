import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { Download, Copy, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Press: React.FC = () => {
  const { language } = useLanguage();

  const translations = {
    EN: {
      hero: {
        title: "Press & Media Resources",
        desc: "We want to make your job easy. Here you'll find everything you need to tell the Gal Data Labs story: high-res assets, key facts, and contact info.",
        btn: "Download Full Press Kit (.zip)",
        note: "Includes: Logos, Photos, Fact Sheet"
      },
      facts: {
        title: "Quick Facts",
        items: [
          { q: "What is Gal Data Labs?", a: "Gal Data Labs is a cultural research institution building infrastructure to democratize access to Japanese youth fashion archives. Founded in 2024, it combines computer vision technology with a 20-year archival collection to preserve and translate gyaru history." },
          { q: "What is GyaruScan?", a: "GyaruScan is an AI-powered translation engine specifically trained on fashion magazines. It identifies layout structures, translates slang (gyaru-go) that standard models miss, and provides cultural context for brands and trends." }
        ]
      },
      assets: {
        title: "Brand Assets",
        logo: "GAL DATA LABS",
        colors: "Primary: Gal Pink, Black. Secondary: Off-White."
      },
      contact: {
        title: "Contact",
        desc: "We respond to media inquiries within 24 hours.",
        media: "Media Inquiries",
        partners: "Partnerships"
      }
    },
    JP: {
      hero: {
        title: "プレス・メディアリソース",
        desc: "私たちはあなたの仕事を簡単にしたいと考えています。Gal Data Labsのストーリーを伝えるために必要な高解像度アセット、主要な事実、連絡先情報をここにまとめました。",
        btn: "プレスキットをダウンロード (.zip)",
        note: "内容：ロゴ、写真、ファクトシート"
      },
      facts: {
        title: "クイックファクト",
        items: [
          { q: "Gal Data Labsとは？", a: "Gal Data Labsは、日本の若者ファッションアーカイブへのアクセスを民主化するインフラを構築する文化研究機関です。2024年に設立され、コンピュータビジョン技術と20年のアーカイブコレクションを組み合わせ、ギャルの歴史を保存・翻訳しています。" },
          { q: "GyaruScanとは？", a: "GyaruScanは、ファッション雑誌に特化してトレーニングされたAI翻訳エンジンです。レイアウト構造を識別し、標準モデルが見逃すスラング（ギャル語）を翻訳し、ブランドやトレンドの文化的背景を提供します。" }
        ]
      },
      assets: {
        title: "ブランドアセット",
        logo: "GAL DATA LABS",
        colors: "プライマリ：ギャルピンク、ブラック。セカンダリ：オフホワイト。"
      },
      contact: {
        title: "お問い合わせ",
        desc: "メディアからのお問い合わせには24時間以内に回答いたします。",
        media: "取材・メディア",
        partners: "パートナーシップ"
      }
    },
    ES: {
      hero: {
        title: "Recursos de Prensa y Medios",
        desc: "Queremos facilitar tu trabajo. Aquí encontrarás todo lo que necesitas para contar la historia de Gal Data Labs: activos de alta resolución, datos clave e información de contacto.",
        btn: "Descargar Kit de Prensa (.zip)",
        note: "Incluye: Logos, Fotos, Hoja de Datos"
      },
      facts: {
        title: "Datos Rápidos",
        items: [
          { q: "¿Qué es Gal Data Labs?", a: "Gal Data Labs es una institución de investigación cultural que construye infraestructura para democratizar el acceso a los archivos de moda juvenil japonesa. Fundada en 2024, combina tecnología de visión por computadora con una colección de archivo de 20 años para preservar y traducir la historia gyaru." },
          { q: "¿Qué es GyaruScan?", a: "GyaruScan es un motor de traducción impulsado por IA entrenado específicamente en revistas de moda. Identifica estructuras de diseño, traduce jerga (gyaru-go) que los modelos estándar pierden y proporciona contexto cultural para marcas y tendencias." }
        ]
      },
      assets: {
        title: "Activos de Marca",
        logo: "GAL DATA LABS",
        colors: "Primario: Rosa Gal, Negro. Secundario: Blanco Hueso."
      },
      contact: {
        title: "Contacto",
        desc: "Respondemos a consultas de medios en 24 horas.",
        media: "Consultas de Medios",
        partners: "Asociaciones"
      }
    }
  };

  const t = translations[language];

  return (
    <div className="bg-white">
      
      {/* SECTION A: HERO */}
      <section className="bg-gray-50 py-24 px-6 md:px-12 border-b border-black">
        <div className="max-w-4xl mx-auto text-center">
           <h1 className="font-serif text-4xl md:text-5xl mb-6">{t.hero.title}</h1>
           <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
             {t.hero.desc}
           </p>
           <Button variant="primary" className="gap-2">
             <Download size={16} /> {t.hero.btn}
           </Button>
           <p className="text-xs text-gray-400 mt-4 uppercase tracking-widest">
             {t.hero.note}
           </p>
        </div>
      </section>

      {/* SECTION B: QUICK FACTS */}
      <section className="py-24 px-6 md:px-12 border-b border-black">
         <div className="max-w-4xl mx-auto">
            <h2 className="font-bold text-sm uppercase tracking-widest mb-8 border-b border-gray-200 pb-2">{t.facts.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {t.facts.items.map((item, i) => (
                   <div key={i}>
                      <h3 className="font-serif text-xl mb-4">{item.q}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-6">
                        {item.a}
                      </p>
                   </div>
               ))}
            </div>
         </div>
      </section>

      {/* SECTION E: BRAND ASSETS */}
      <section className="py-24 px-6 md:px-12 border-b border-black">
         <div className="max-w-4xl mx-auto">
            <h2 className="font-bold text-sm uppercase tracking-widest mb-12 border-b border-gray-200 pb-2">{t.assets.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {/* Logo Block */}
               <div className="border border-gray-200 p-8 text-center">
                  <div className="h-32 flex items-center justify-center bg-white mb-6">
                     <span className="font-serif text-2xl font-bold">{t.assets.logo}</span>
                  </div>
                  <div className="flex gap-4 justify-center">
                     <button className="text-xs uppercase font-bold text-gal-pink hover:underline">PNG</button>
                     <button className="text-xs uppercase font-bold text-gal-pink hover:underline">SVG</button>
                  </div>
               </div>

               {/* Colors Block */}
               <div className="border border-gray-200 p-8">
                  <div className="flex gap-4 mb-4">
                     <div className="w-16 h-16 bg-gal-pink flex items-center justify-center text-[10px] text-white">#FF1493</div>
                     <div className="w-16 h-16 bg-black flex items-center justify-center text-[10px] text-white">#000000</div>
                     <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-[10px] text-black">#F4F4F4</div>
                  </div>
                  <p className="text-xs text-gray-500">
                     {t.assets.colors}
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* SECTION H: CONTACT */}
      <section className="py-24 px-6 md:px-12 bg-gal-black text-white">
         <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                  <h2 className="font-serif text-3xl mb-6">{t.contact.title}</h2>
                  <p className="text-gray-400 mb-8">
                     {t.contact.desc}
                  </p>
               </div>
               <div className="space-y-4">
                  <div>
                     <span className="block text-xs uppercase text-gray-500 tracking-widest mb-1">{t.contact.media}</span>
                     <a href="mailto:press@galdata.jp" className="text-xl hover:text-gal-pink transition-colors">press@galdata.jp</a>
                  </div>
                  <div>
                     <span className="block text-xs uppercase text-gray-500 tracking-widest mb-1">{t.contact.partners}</span>
                     <a href="mailto:partnerships@galdata.jp" className="text-xl hover:text-gal-pink transition-colors">partnerships@galdata.jp</a>
                  </div>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Press;