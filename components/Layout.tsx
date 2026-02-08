import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage } = useLanguage();

  const translations = {
    EN: {
      tagline: 'Cultural Research Infrastructure',
      nav: {
        scan: 'GalScan',
        research: 'Research',
        about: 'About',
        press: 'Press',
        waitlist: 'Join Waitlist'
      },
      footer: {
        mission: 'Democratizing access to gyaru culture. Building tools for preservation and research.',
        subscribe: 'Subscribe for Updates',
        subscribeBtn: 'Join',
        placeholder: 'Enter your email',
        disclaimer: 'Gal Data Labs is an independent cultural research platform. All content is presented for educational, archival, and analytical purposes. If you are a rights holder and wish to request edits or removal, please contact us.',
        headers: {
          platform: 'Platform',
          research: 'Research',
          institution: 'Institution',
          legal: 'Legal'
        },
        links: {
          gallery: 'Scan Gallery (Soon)',
          docs: 'API Docs',
          journal: 'Journal',
          method: 'Methodology',
          archive: 'Archive',
          about: 'About Us',
          missionLink: 'Mission',
          terms: 'Terms of Service',
          privacy: 'Privacy Policy',
          dmca: 'DMCA & Copyright',
          refund: 'Refund Policy',
          usage: 'Acceptable Use'
        }
      }
    },
    JP: {
      tagline: '文化研究インフラ',
      nav: {
        scan: 'ギャルスキャン',
        research: '研究',
        about: '私たちについて',
        press: 'プレス',
        waitlist: '参加登録'
      },
      footer: {
        mission: 'ギャル文化へのアクセスを民主化する。保存と研究のためのツールを構築する。',
        subscribe: '最新情報を購読',
        subscribeBtn: '登録',
        placeholder: 'メールアドレスを入力',
        disclaimer: 'Gal Data Labsは独立した文化研究プラットフォームです。すべてのコンテンツは教育、アーカイブ、分析を目的として提示されています。権利者の方で編集や削除をご希望の場合は、お問い合わせください。',
        headers: {
          platform: 'プラットフォーム',
          research: '研究',
          institution: '組織',
          legal: '法的情報'
        },
        links: {
          gallery: 'スキャンギャラリー (近日公開)',
          docs: 'APIドキュメント',
          journal: 'ジャーナル',
          method: '方法論',
          archive: 'アーカイブ',
          about: '私たちについて',
          missionLink: 'ミッション',
          terms: '利用規約',
          privacy: 'プライバシーポリシー',
          dmca: '著作権について',
          refund: '返金ポリシー',
          usage: '利用ガイドライン'
        }
      }
    },
    ES: {
      tagline: 'Infraestructura de Investigación Cultural',
      nav: {
        scan: 'GalScan',
        research: 'Investigación',
        about: 'Nosotros',
        press: 'Prensa',
        waitlist: 'Lista de Espera'
      },
      footer: {
        mission: 'Democratizando el acceso a la cultura gyaru. Construyendo herramientas para la preservación e investigación.',
        subscribe: 'Suscribirse',
        subscribeBtn: 'Unirse',
        placeholder: 'Introduce tu email',
        disclaimer: 'Gal Data Labs es una plataforma independiente de investigación cultural. Todo el contenido se presenta con fines educativos, de archivo y analíticos. Si es titular de derechos y desea solicitar ediciones o eliminación, contáctenos.',
        headers: {
          platform: 'Plataforma',
          research: 'Investigación',
          institution: 'Institución',
          legal: 'Legal'
        },
        links: {
          gallery: 'Galería (Pronto)',
          docs: 'Documentación API',
          journal: 'Diario',
          method: 'Metodología',
          archive: 'Archivo',
          about: 'Sobre Nosotros',
          missionLink: 'Misión',
          terms: 'Términos de Servicio',
          privacy: 'Política de Privacidad',
          dmca: 'DMCA y Derechos de Autor',
          refund: 'Política de Reembolso',
          usage: 'Uso Aceptable'
        }
      }
    }
  };

  const t = translations[language];

  const navLinks = [
    { name: 'GalScan', path: '/gyaruscan', label: t.nav.scan },
    { name: 'Research', path: '/blog', label: t.nav.research },
    { name: 'About', path: '/about', label: t.nav.about },
    { name: 'Press', path: '/press', label: t.nav.press },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white w-full overflow-x-hidden">
      {/* Editorial Header */}
      <header className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-black h-20 flex items-center justify-between px-6 md:px-12 transition-all duration-300">
        
        {/* Logo Area */}
        <div className="flex-shrink-0 z-50">
          <Link to="/" className="group flex flex-col">
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-tighter leading-none group-hover:text-gal-pink transition-colors">
              GAL DATA LABS
            </h1>
            <span className="text-[10px] md:text-[11px] font-sans font-medium tracking-[0.3em] uppercase mt-1">
              {t.tagline}
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path} 
              className="group flex flex-col items-center relative"
            >
              <span className={`font-serif text-sm uppercase tracking-widest mb-1 transition-colors ${location.pathname === link.path ? 'text-gal-pink font-bold' : 'text-gray-500 group-hover:text-black'}`}>
                {link.label}
              </span>
            </Link>
          ))}
          <div className="h-4 w-px bg-gray-300 mx-2"></div>
          
          {/* Language Toggle */}
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
            <button 
              onClick={() => setLanguage('JP')}
              className={`${language === 'JP' ? 'text-black underline underline-offset-4 decoration-gal-pink decoration-2' : 'text-gray-400 hover:text-black'} transition-colors`}
            >
              JP
            </button>
            <span className="text-gray-300">/</span>
            <button 
              onClick={() => setLanguage('EN')}
              className={`${language === 'EN' ? 'text-black underline underline-offset-4 decoration-gal-pink decoration-2' : 'text-gray-400 hover:text-black'} transition-colors`}
            >
              EN
            </button>
            <span className="text-gray-300">/</span>
            <button 
              onClick={() => setLanguage('ES')}
              className={`${language === 'ES' ? 'text-black underline underline-offset-4 decoration-gal-pink decoration-2' : 'text-gray-400 hover:text-black'} transition-colors`}
            >
              ES
            </button>
          </div>

          <Link to="/gyaruscan">
            <button className="bg-black text-white px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gal-pink transition-colors border border-black">
              {t.nav.waitlist}
            </button>
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button 
          className="md:hidden z-50 p-2 -mr-2 text-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={32} strokeWidth={1} /> : <Menu size={32} strokeWidth={1} />}
        </button>

        {/* Mobile Full Screen Menu */}
        <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col justify-center px-12 space-y-8">
             {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className="group border-b border-gray-100 pb-4"
              >
                <span className="block font-serif text-4xl mb-2 group-hover:text-gal-pink transition-colors">
                  {link.label}
                </span>
                <span className="block text-xs tracking-widest text-gray-400">
                  {link.name}
                </span>
              </Link>
            ))}
             <div className="pt-8 flex gap-6 text-xl font-bold">
                <button onClick={() => { setLanguage('JP'); setIsMenuOpen(false); }} className={language === 'JP' ? 'text-gal-pink' : ''}>JP</button>
                <button onClick={() => { setLanguage('EN'); setIsMenuOpen(false); }} className={language === 'EN' ? 'text-gal-pink' : ''}>EN</button>
                <button onClick={() => { setLanguage('ES'); setIsMenuOpen(false); }} className={language === 'ES' ? 'text-gal-pink' : ''}>ES</button>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-white pt-16 border-t border-black w-full overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-16 pb-16">
          
          {/* LEFT: Brand, Mission, Subscribe */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-8">
             <div>
               <h2 className="font-serif text-3xl tracking-tight text-white mb-2">GAL DATA LABS</h2>
               <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                 {t.tagline}
               </span>
             </div>

             <div className="border-l-2 border-gal-pink pl-6 py-1">
               <p className="text-gray-300 text-sm leading-7 font-light mb-4 max-w-sm">
                 {t.footer.mission}
               </p>
               <span className="block text-[10px] font-bold text-gray-600 tracking-[0.2em] uppercase">
                 EST. 2024 — TOKYO, JP
               </span>
             </div>

             {/* Footer Subscribe */}
             <div className="w-full max-w-sm mt-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3 block">
                  {t.footer.subscribe}
                </label>
                <div className="flex border-b border-gray-700 pb-2 transition-colors focus-within:border-gal-pink group">
                  <input 
                    type="email" 
                    placeholder={t.footer.placeholder}
                    className="bg-transparent text-white placeholder-gray-600 text-sm w-full focus:outline-none font-light"
                  />
                  <button className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">
                    {t.footer.subscribeBtn}
                  </button>
                </div>
             </div>

             {/* Social Icons Row */}
             <div className="flex items-center gap-5 mt-2">
               {/* X (Twitter) */}
               <a href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="X (Twitter)">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                 </svg>
               </a>
               {/* Instagram */}
               <a href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="Instagram">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                 </svg>
               </a>
               {/* Threads */}
               <a href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="Threads">
                 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21.5c-4.5 0-8.5-3.5-8.5-9s4-9 9-9c3.5 0 6 2 6 5.5v2.5a2.5 2.5 0 0 1-5 0v-2a4.5 4.5 0 1 0-2 8" />
                 </svg>
               </a>
               {/* TikTok */}
               <a href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="TikTok">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"/>
                  </svg>
               </a>
               {/* Substack */}
               <a href="#" className="text-gray-500 hover:text-white transition-colors" aria-label="Substack">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
                  </svg>
               </a>
             </div>
          </div>

          {/* RIGHT: Links Grid */}
          <div className="lg:col-span-8 xl:col-span-9 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-4 lg:gap-x-12 xl:gap-8 text-sm">
            <div>
              <h3 className="font-bold mb-6 text-gray-500 tracking-widest uppercase text-xs">
                {t.footer.headers.platform}
              </h3>
              <ul className="space-y-4">
                <li><Link to="/gyaruscan" className="hover:text-gal-pink transition-colors">GalScan</Link></li>
                <li><Link to="/gyaruscan" className="hover:text-gal-pink transition-colors text-gray-500">{t.footer.links.gallery}</Link></li>
                <li><Link to="/gyaruscan" className="hover:text-gal-pink transition-colors text-gray-500">{t.footer.links.docs}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-6 text-gray-500 tracking-widest uppercase text-xs">
                {t.footer.headers.research}
              </h3>
              <ul className="space-y-4">
                <li><Link to="/blog" className="hover:text-gal-pink transition-colors">{t.footer.links.journal}</Link></li>
                <li><Link to="/blog" className="hover:text-gal-pink transition-colors">{t.footer.links.method}</Link></li>
                <li><Link to="/about" className="hover:text-gal-pink transition-colors">{t.footer.links.archive}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-6 text-gray-500 tracking-widest uppercase text-xs">
                 {t.footer.headers.institution}
              </h3>
              <ul className="space-y-4">
                <li><Link to="/about" className="hover:text-gal-pink transition-colors">{t.footer.links.about}</Link></li>
                <li><Link to="/about" className="hover:text-gal-pink transition-colors">{t.footer.links.missionLink}</Link></li>
                <li><Link to="/press" className="hover:text-gal-pink transition-colors">{t.nav.press}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-6 text-gray-500 tracking-widest uppercase text-xs">
                {t.footer.headers.legal}
              </h3>
              <ul className="space-y-4">
                <li><Link to="/terms" className="hover:text-gal-pink transition-colors">{t.footer.links.terms}</Link></li>
                <li><Link to="/privacy" className="hover:text-gal-pink transition-colors">{t.footer.links.privacy}</Link></li>
                <li><Link to="/dmca" className="hover:text-gal-pink transition-colors">{t.footer.links.dmca}</Link></li>
                <li><Link to="/refund" className="hover:text-gal-pink transition-colors">{t.footer.links.refund}</Link></li>
                <li><Link to="/acceptable-use" className="hover:text-gal-pink transition-colors">{t.footer.links.usage}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 pb-8">
            <p className="text-[10px] text-gray-600 leading-relaxed max-w-3xl border-t border-gray-800 pt-6">
                {t.footer.disclaimer}
            </p>
        </div>
        
        {/* Editorial Footer Branding */}
        <div className="w-full border-t border-gray-900 mt-0">
             <div className="max-w-screen-2xl mx-auto flex flex-col items-center">
                 <h1 className="font-serif text-[13vw] leading-none text-[#1a1a1a] select-none tracking-tighter py-4 text-center w-full">
                     GAL DATA LABS
                 </h1>
                 <div className="w-full flex justify-between text-[10px] text-gray-600 uppercase tracking-widest px-6 md:px-0 pb-6 max-w-screen-2xl">
                    <span>© 2026 Gal Data Labs. All rights reserved.</span>
                    <span>Tokyo, Japan</span>
                 </div>
             </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;