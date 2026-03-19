import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export const WhoWeAre = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.pexels.com/photos/7464703/pexels-photo-7464703.jpeg" 
                alt="Our Team Working" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl z-0" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl z-0" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-accent p-8 rounded-3xl shadow-xl z-20 hidden md:block"
            >
              <p className="text-primary font-black text-4xl mb-1">15+</p>
              <p className="text-primary/70 font-bold text-xs uppercase tracking-widest">Years of Trust</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              Your Reliable Partner in Every <span className="text-accent">Mile</span> of Your Journey
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              First & Fast Packers and Movers is a premier relocation service provider in India. 
              With over 15 years of excellence, we have built a reputation for being the most 
              trusted, efficient, and customer-centric moving company in the industry.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Expert Packing with Premium Materials",
                "Real-time Tracking & Support",
                "Fully Insured Moving Services",
                "Dedicated & Professional Crew"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-accent/10 p-1 rounded-full">
                    <CheckCircle2 className="text-accent" size={20} />
                  </div>
                  <span className="text-primary font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-accent hover:text-primary transition-all shadow-xl">
              Learn More About Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
