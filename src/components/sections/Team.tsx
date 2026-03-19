import { motion } from 'motion/react';

export const Team = () => {
  const team = [
    { name: "Rohit Kumar", role: "Founder", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
    { name: "Zoya", role: "HR", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
    { name: "Sravan", role: "Marketing Executive", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
    { name: "Suhail", role: "Team Leader", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Amit", role: "Logistics Manager", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" },
    { name: "Neha", role: "Customer Support", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" }
  ];

  // Duplicate for seamless marquee
  const marqueeItems = [...team, ...team];

  return (
    <section className="py-24 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
        <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Team</h2>
        <h3 className="text-4xl font-bold text-primary">The Experts Behind Your Move</h3>
      </div>

      <div className="relative flex">
        <motion.div 
          animate={{ x: ["-50%", 0] }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-8 whitespace-nowrap"
        >
          {marqueeItems.map((member, i) => (
            <div 
              key={i}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl text-center group min-w-[280px] flex flex-col items-center"
            >
              <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-accent/20 group-hover:border-accent transition-colors">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-1">{member.name}</h4>
              <p className="text-gray-500 text-sm font-medium">{member.role}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
