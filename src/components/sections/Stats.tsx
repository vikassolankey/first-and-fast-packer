import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Building2, MapPin, Truck } from 'lucide-react';

const CountUp = ({ value, suffix }: { value: number, suffix: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}{suffix}</span>;
};

export const Stats = () => {
  const stats = [
    { label: "Years of Experience", value: 15, suffix: "+", icon: <Building2 size={32} />, img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400" },
    { label: "Happy Clients", value: 5000, suffix: "+", icon: <Users size={32} />, img: "https://plus.unsplash.com/premium_photo-1661771773771-a093c948ba92?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xpZW50c3xlbnwwfHwwfHx8MA%3D%3D" },
    { label: "Cities Served", value: 100, suffix: "+", icon: <MapPin size={32} />, img: "https://wallpaperbat.com/img/8608178-supply-chain-trends.jpg" },
    { label: "Successful Moves", value: 12000, suffix: "+", icon: <Truck size={32} />, img: "https://wallpaperbat.com/img/8608181-colliers-logistics-market-overview.png" }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-primary z-0 opacity-95" />
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              className="relative group h-64 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center text-center p-6"
            >
              {/* Card Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={stat.img} 
                  alt={stat.label} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
              </div>

              <div className="relative z-10">
                <motion.div 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-accent mb-4 flex justify-center"
                >
                  {stat.icon}
                </motion.div>
                <h4 className="text-5xl font-black text-white mb-2">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </h4>
                <p className="text-accent font-bold uppercase tracking-wider text-xs">{stat.label}</p>
              </div>
              
              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 transition-all duration-500 rounded-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
