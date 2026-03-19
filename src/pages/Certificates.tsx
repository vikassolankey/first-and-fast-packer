import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download, Eye, ShieldCheck, CheckCircle2, X } from 'lucide-react';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  const certificates = [
    {
      title: "GST Registration Certificate",
      id: "GST-2024-001",
      description: "Goods and Services Tax registration certificate issued by the Government of India.",
      icon: <ShieldCheck size={40} className="text-accent" />,
      viewUrl: "/gallery/gst.pdf", 
      downloadUrl: "/gallery/gst.pdf",
      previewImg: "/gallery/g1.jpeg"
    },
    {
      title: "Udyam Registration Certificate",
      id: "UDYAM-UP-00-0000000",
      description: "MSME Udyam registration for First & Fast Packers and Movers.",
      icon: <CheckCircle2 size={40} className="text-accent" />,
      viewUrl: "/gallery/udyam.pdf",
      downloadUrl: "/gallery/udyam.pdf",
      previewImg: "/gallery/g2.jpeg"
    }
  ];

  return (
    <div className="pt-20">
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Our Certificates
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            We are a fully registered and compliant logistics company. View our official certifications below.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {certificates.map((cert, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl border border-accent/10 group h-full flex flex-col"
              >
                <div className="p-8 md:p-12 flex-grow">
                  <div className="flex justify-between items-start mb-8">
                    <div className="bg-accent/10 p-4 rounded-2xl">
                      {cert.icon}
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                      ID: {cert.id}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">{cert.title}</h2>
                  <p className="text-gray-500 mb-10 leading-relaxed text-lg">{cert.description}</p>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setSelectedCert(cert)}
                      className="flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-xl font-bold hover:bg-accent hover:text-primary transition-all shadow-lg"
                    >
                      <Eye size={20} /> View
                    </button>
                    <a 
                      href={cert.downloadUrl}
                      download
                      className="flex items-center justify-center gap-2 bg-accent text-primary py-4 rounded-xl font-bold hover:bg-white transition-all shadow-lg"
                    >
                      <Download size={20} /> Download
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* View Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full h-[85vh] bg-white rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 z-20 bg-primary/20 hover:bg-primary/40 text-primary p-2 rounded-full transition-all"
              >
                <X size={24} />
              </button>
              
              <div className="h-full flex flex-col">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-2xl font-bold text-primary">{selectedCert.title}</h3>
                  <p className="text-sm text-gray-400">ID: {selectedCert.id}</p>
                </div>
                <div className="flex-grow p-4 overflow-auto flex items-center justify-center bg-gray-50">
                  <img 
                    src={selectedCert.previewImg} 
                    alt={selectedCert.title} 
                    className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
                  />
                </div>
                <div className="p-6 border-t border-gray-100 flex justify-end gap-4">
                  <a 
                    href={selectedCert.downloadUrl}
                    download
                    className="flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all shadow-lg"
                  >
                    <Download size={20} /> Download Certificate
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certificates;
