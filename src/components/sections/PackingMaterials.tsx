import { motion } from 'motion/react';
import { Package, Shield, Layers, Box } from 'lucide-react';

export const PackingMaterials = ({ onOpenQuote }: { onOpenQuote?: () => void }) => {
  const materials = [
    {
      title: "Heavy-Duty Corrugated Boxes",
      desc: "Double-walled boxes designed to withstand weight and prevent crushing during transit.",
      img: "https://images.pexels.com/photos/7203699/pexels-photo-7203699.jpeg",
      icon: <Box size={24} />
    },
    {
      title: "Premium Bubble Wrap",
      desc: "Multi-layered air cushioning to protect fragile items like glassware and electronics.",
      img: "https://images.pexels.com/photos/36539006/pexels-photo-36539006.jpeg",
      icon: <Layers size={24} />
    },
    {
      title: "Stretch & Shrink Film",
      desc: "Industrial-grade film to secure furniture and prevent dust or moisture damage.",
      img: "https://images.pexels.com/photos/4498136/pexels-photo-4498136.jpeg",
      icon: <Shield size={24} />
    },
    {
      title: "Corrugated Sheets",
      desc: "Extra padding for large furniture and appliances to prevent scratches and dents.",
      img: "https://images.pexels.com/photos/479450/pexels-photo-479450.jpeg",
      icon: <Package size={24} />
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Premium Packing</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
              Professional Materials for <span className="text-accent">Maximum Safety</span>
            </h3>
          </div>
          <p className="text-gray-500 text-lg lg:max-w-md">
            We don't compromise on quality. Our team uses industry-leading materials to ensure your belongings are protected against every bump on the road.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {materials.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative h-80 rounded-[2.5rem] overflow-hidden mb-6 shadow-xl">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 right-6 bg-accent text-primary p-3 rounded-2xl shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {item.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 bg-primary rounded-[3rem] p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10">
            <h4 className="text-3xl font-bold text-white mb-6">Need specialized packing for fragile items?</h4>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              From grand pianos to delicate crystalware, our professionals have the expertise and the materials to handle it all with care.
            </p>
            <button 
              onClick={onOpenQuote}
              className="bg-accent text-primary px-10 py-4 rounded-xl font-bold hover:bg-white transition-all shadow-xl"
            >
              Get a Custom Packing Quote
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
