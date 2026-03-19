import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FAQ = () => {
  const faqs = [
    {
      question: "How do I get a quote for my move?",
      answer: "You can get a free quote by calling us at 8076077865 or by filling out the 'Get Quote' form on our website. Our team will contact you for a survey and provide a transparent estimate."
    },
    {
      question: "What items are not allowed for transport?",
      answer: "We do not transport hazardous materials, flammable liquids, explosives, or perishable food items. Please contact our support team for a detailed list of prohibited items."
    },
    {
      question: "Do you provide insurance for my belongings?",
      answer: "Yes, we offer comprehensive transit insurance to protect your goods against any unforeseen damage or loss during the moving process. Our team will guide you through the insurance options."
    },
    {
      question: "How long does it take to move my household items?",
      answer: "The duration depends on the volume of goods and the distance between the origin and destination. Local moves usually take 1 day, while inter-city moves can take 3-7 days."
    },
    {
      question: "Do you provide packing materials?",
      answer: "Yes, we provide high-quality packing materials including bubble wraps, corrugated sheets, heavy-duty boxes, and stretch films to ensure the safety of your belongings."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full text-accent font-bold text-sm uppercase tracking-widest mb-4">
            <HelpCircle size={16} />
            <span>Support Center</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-lg">Everything you need to know about our moving services and processes.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`border rounded-3xl overflow-hidden transition-all duration-300 ${activeIndex === i ? 'border-accent bg-accent/5 shadow-lg' : 'border-gray-100 bg-white hover:border-accent/30'}`}
            >
              <button 
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <span className={`text-lg md:text-xl font-bold transition-colors ${activeIndex === i ? 'text-accent' : 'text-primary'}`}>{faq.question}</span>
                <div className={`p-2 rounded-full transition-transform duration-300 ${activeIndex === i ? 'bg-accent text-white rotate-180' : 'bg-gray-100 text-gray-400'}`}>
                  <ChevronDown size={20} />
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 md:px-8 pb-8 text-gray-600 leading-relaxed text-lg border-t border-accent/10 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
