import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye } from 'lucide-react';

export const Gallery = ({ layout = 'grid' }: { layout?: 'grid' | 'marquee' }) => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const images = Array.from({ length: 16 }, (_, i) => `/gallery/g${i + 1}.jpeg`);

  const marqueeItems = [...images, ...images];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
        <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Gallery</h2>
        <h3 className="text-4xl font-bold text-primary">Work in Action</h3>
      </div>

      {layout === 'marquee' ? (
        <div className="relative flex">
          <motion.div 
            animate={{ x: [0, "-50%"] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex gap-6 whitespace-nowrap"
          >
            {marqueeItems.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                onClick={() => setSelectedImg(img)}
                className="relative h-80 w-[400px] rounded-3xl overflow-hidden shadow-xl group cursor-pointer shrink-0"
              >
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="text-white" size={40} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImg(img)}
                className="relative h-72 rounded-3xl overflow-hidden shadow-lg group cursor-pointer"
              >
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="text-white" size={40} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-5xl w-full h-auto"
            >
              <img src={selectedImg} alt="Preview" className="w-full h-full object-contain rounded-xl" referrerPolicy="no-referrer" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
