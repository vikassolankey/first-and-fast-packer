import { motion } from 'motion/react';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { Team } from '../components/sections/Team';
import { WhoWeAre } from '../components/sections/WhoWeAre';
import { Stats } from '../components/sections/Stats';
import { CheckCircle2, Award, ShieldCheck, Clock } from 'lucide-react';

const About = () => (
  <div className="pt-20">
    {/* Hero Section */}
    <section className="relative py-32 bg-primary overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000" 
          alt="Logistics Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter"
        >
          OUR <span className="text-accent">STORY</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
        >
          Redefining the standards of relocation with precision, care, and a commitment to excellence since 2008.
        </motion.p>
      </div>
    </section>

    <WhoWeAre />
    <Stats />

    {/* Mission & Vision */}
    <section className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100"
          >
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-3xl font-bold text-primary mb-6">Our Mission</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is to provide stress-free and seamless relocation experiences through innovative logistics solutions, 
              highly trained professionals, and a customer-first approach. We aim to be the most reliable bridge between 
              your old memories and new beginnings.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary p-12 rounded-[3rem] shadow-xl text-white"
          >
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary mb-8">
              <Award size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              To become India's most preferred logistics and relocation partner by setting benchmarks in safety, 
              speed, and service quality. We envision a future where every move is a celebration of progress, 
              powered by our dedication and technological edge.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Core Values</h2>
          <h3 className="text-4xl font-bold text-primary">What Drives Us</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Integrity", desc: "Honesty and transparency in every quote and every move.", icon: <CheckCircle2 /> },
            { title: "Efficiency", desc: "Optimizing every route and process for faster delivery.", icon: <Clock /> },
            { title: "Safety", desc: "Treating your belongings with the same care as our own.", icon: <ShieldCheck /> }
          ].map((value, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-3xl bg-gray-50 border border-gray-100 hover:border-accent/30 transition-all group"
            >
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h4 className="text-2xl font-bold text-primary mb-4">{value.title}</h4>
              <p className="text-gray-500 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <WhyChooseUs />
    <Team />
  </div>
);

export default About;
