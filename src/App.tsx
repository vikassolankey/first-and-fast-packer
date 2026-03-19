import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { TopHeader } from './components/layout/TopHeader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingButtons } from './components/layout/FloatingButtons';
import { QuoteModal } from './components/common/QuoteModal';

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Branches from './pages/Branches';
import Certificates from './pages/Certificates';
import Video from './pages/Video';
import Contact from './pages/Contact';

// --- Scroll To Top on Route Change ---
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Auto popup after 3 seconds on initial load
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 3000);

    // Google Translate Initialization
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
        },
        'google_translate_element'
      );
    };

    const addScript = document.createElement('script');
    addScript.setAttribute('src', '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit');
    document.body.appendChild(addScript);

    return () => {
      clearTimeout(timer);
      // Optional: cleanup script if needed, though usually global scripts stay
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <TopHeader />
        <Navbar onOpenQuote={() => setIsModalOpen(true)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenQuote={() => setIsModalOpen(true)} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/video" element={<Video />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
        <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </Router>
  );
}
