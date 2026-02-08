import React, { useEffect, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Home from './pages/Home';
import Manifesto from './pages/Manifesto';
import Blog from './pages/Blog';
import GyaruScan from './pages/GyaruScan';
import About from './pages/About';
import Press from './pages/Press';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import DMCA from './pages/DMCA';
import RefundPolicy from './pages/RefundPolicy';
import AcceptableUsePolicy from './pages/AcceptableUsePolicy';
import BlogPost_MobileFashion from './pages/BlogPost_MobileFashion';
import BlogPost_SelfDesign from './pages/BlogPost_SelfDesign';
import { LanguageProvider } from './contexts/LanguageContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageLoader = () => (
  <div className="w-full min-h-[50vh] flex items-center justify-center">
    <div className="flex flex-col items-center">
       <div className="w-8 h-8 border-2 border-black border-t-gal-pink rounded-full animate-spin mb-4"></div>
       <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Loading Content</span>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/manifesto" element={<Manifesto />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/mobile-phone-fashion" element={<BlogPost_MobileFashion />} />
                <Route path="/blog/self-design" element={<BlogPost_SelfDesign />} />
                <Route path="/gyaruscan" element={<GyaruScan />} />
                <Route path="/about" element={<About />} />
                <Route path="/press" element={<Press />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/dmca" element={<DMCA />} />
                <Route path="/refund" element={<RefundPolicy />} />
                <Route path="/acceptable-use" element={<AcceptableUsePolicy />} />
              </Routes>
            </Suspense>
          </Layout>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
};

export default App;