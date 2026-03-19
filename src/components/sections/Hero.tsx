import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Phone, Truck, ChevronRight } from 'lucide-react';

export const Hero = ({ onOpenQuote }: { onOpenQuote: () => void }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const slides = [
    'https://images.pexels.com/photos/5025670/pexels-photo-5025670.jpeg',
    'https://wallpaperaccess.com/full/6712827.jpg',
    'https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg',
    "https://wallpaperbat.com/img/916804-truck-wallpaper-1-transport-manager-d-logan-logistics.jpg",
    "https://images.pexels.com/photos/6407558/pexels-photo-6407558.jpeg",
    "https://wallpaperbat.com/img/8608216-trailers-in-logistics.webp",
  ];

  const typingWords = ["Safe Moving", "Fast Delivery", "Trusted Packers & Movers"];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(slideInterval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentWord = typingWords[textIndex];
      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingWords.length);
        }
      }
    }, isDeleting ? 50 : 150);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex]);

  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Slider */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-primary/60 z-10" />
          <img 
            src={slides[currentSlide]} 
            alt="Logistics" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 relative z-20 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 px-4 py-2 rounded-full text-accent mb-6"
          >
            <ShieldCheck size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Premium Relocation Services</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Experience <span className="text-accent">{displayText}</span><span className="animate-pulse">|</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-200 mb-10 leading-relaxed"
          >
            First & Fast Packers and Movers provides top-notch shifting solutions across India. 
            We handle your belongings with the utmost care and precision.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={onOpenQuote}
              className="bg-accent text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-white transition-all shadow-xl flex items-center justify-center gap-2"
            >
              Get Free Quote <ChevronRight size={20} />
            </button>
            <a href="tel:8076077865" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              <Phone size={20} /> Call Now
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Truck Animation */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0],
          y: [0, -10, 0]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 right-10 hidden lg:block opacity-20 pointer-events-none"
      >
        <Truck size={300} className="text-white" />
      </motion.div>
    </section>
  );
};
