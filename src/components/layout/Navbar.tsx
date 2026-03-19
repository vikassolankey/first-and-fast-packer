import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Truck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = ({ onOpenQuote }: { onOpenQuote: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Video', path: '/video' },
    { name: 'Branches', path: '/branches' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`sticky top-0 md:top-8 z-40 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={`glass rounded-2xl px-6 py-3 flex justify-between items-center shadow-lg`}>
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Truck className="text-accent" size={24} />
            </div>
            <span className="font-bold text-lg md:text-xl text-primary">
              First <span className="text-accent">&</span> Fast
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-accent ${location.pathname === item.path ? 'text-accent' : 'text-primary'}`}
              >
                {item.name}
              </Link>
            ))}
            <button 
              onClick={onOpenQuote}
              className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-accent hover:text-primary transition-all shadow-md"
            >
              Get Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden py-6 px-4 flex flex-col gap-4"
          >
            {menuItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-primary border-b border-gray-100 pb-2"
              >
                {item.name}
              </Link>
            ))}
            <button 
              onClick={() => {
                setIsOpen(false);
                onOpenQuote();
              }}
              className="bg-primary text-white text-center py-3 rounded-xl font-bold"
            >
              Get Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
