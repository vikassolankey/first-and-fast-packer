import { motion } from 'motion/react';
import { ClipboardCheck, PackageCheck, Truck, Home } from 'lucide-react';

export const MovingProcess = () => {
  const steps = [
    {
      title: "Survey & Quote",
      desc: "Our experts visit your location to assess items and provide a transparent quote.",
      icon: <ClipboardCheck size={32} />,
      color: "bg-blue-500"
    },
    {
      title: "Packing & Loading",
      desc: "We use high-quality materials to pack and carefully load your belongings.",
      icon: <PackageCheck size={32} />,
      color: "bg-purple-500"
    },
    {
      title: "Safe Transit",
      desc: "Your goods are transported in specialized carriers with real-time tracking.",
      icon: <Truck size={32} />,
      color: "bg-accent"
    },
    {
      title: "Unloading & Unpacking",
      desc: "We safely unload and help you set up your new home or office.",
      icon: <Home size={32} />,
      color: "bg-emerald-500"
    }
  ];

  return (
    <section className="py-24 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Process</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary">How It Works</h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden lg:block z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-20 h-20 ${step.color} text-white rounded-full flex items-center justify-center shadow-xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                  {step.icon}
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex-grow">
                  <span className="text-accent font-black text-4xl opacity-10 absolute top-4 right-4 group-hover:opacity-20 transition-opacity">0{i + 1}</span>
                  <h4 className="text-xl font-bold text-primary mb-3">{step.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
