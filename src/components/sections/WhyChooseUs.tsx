import { motion } from 'motion/react';
import { ShieldCheck, CheckCircle2, Star, Users, Package } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    { title: "100% Safe & Secure", desc: "Your belongings are insured and handled with care.", icon: <ShieldCheck size={40} /> },
    { title: "GST Approved", desc: "Fully compliant and registered logistics company.", icon: <CheckCircle2 size={40} /> },
    { title: "JustDial Certified", desc: "Top-rated service provider with verified reviews.", icon: <Star size={40} /> },
    { title: "Professional Staff", desc: "Trained experts for packing, loading, and moving.", icon: <Users size={40} /> },
    { title: "Affordable Pricing", desc: "Transparent costs with no hidden charges.", icon: <Package size={40} /> }
  ];

  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">The Most Trusted Name in Relocation</h3>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            We don't just move boxes; we move memories. Our commitment to excellence 
            and customer satisfaction makes us the preferred choice for thousands of families.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="text-accent">{f.icon}</div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:w-1/2 relative"
        >
          <div className="absolute -inset-4 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <img 
            src="https://images.pexels.com/photos/4480797/pexels-photo-4480797.jpeg" 
            alt="Trusted Service" 
            className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};
