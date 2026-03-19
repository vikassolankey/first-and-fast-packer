import { motion } from 'motion/react';
import { ExternalLink, Star, ShieldCheck, Globe } from 'lucide-react';

const profiles = [
  {
    name: "Justdial",
    subtitle: "Verified Service Provider",
    icon: "https://getwork.org/_next/static/images/c5-41470bac3ccc2ca09282678d395f45fb.png",
    link: "https://www.justdial.com/Noida/First-And-Fast-Packers-And-Movers-Near-Mahila-Park-Harola/011PXX11-XX11-151023113148-A5I9_BZDET",
    color: "border-[#007aff]/20"
  },
  {
    name: "IndiaMART",
    subtitle: "Leading B2B Marketplace",
    icon: "https://vectorseek.com/wp-content/uploads/2023/09/IndiaMART-Logo-Vector.svg-.png",
    link: "https://www.indiamart.com/first-fast-packers-and-movers/",
    color: "border-[#2e3192]/20"
  },
  {
    name: "IndianYellowPages",
    subtitle: "Business Directory Listing",
    icon: "https://static.indianyellowpages.com/images/iyp_logo.png",
    link: "https://www.indianyellowpages.com/noida/first-fast-packers-and-movers-10050412/#pdContactInfo",
    color: "border-[#ed1c24]/20"
  }
];

export const VerifiedProfiles = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest mb-2"
          >
            Trust & Credibility
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
          >
            Verified Business Profiles
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
          >
            We are listed and trusted on top platforms like Justdial, IndiaMART, and IndianYellowPages. 
            Check our verified profiles to see our ratings and reviews.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile, index) => (
            <motion.a
              key={index}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className={`bg-white p-8 rounded-[2.5rem] shadow-lg border-2 ${profile.color} flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl group`}
            >
              <div className="mb-6 bg-gray-50 p-6 rounded-2xl group-hover:bg-white transition-colors duration-300 w-full h-24 flex items-center justify-center">
                <img 
                  src={profile.icon} 
                  alt={profile.name} 
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    // Fallback to a placeholder if image fails to load
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/150x50?text=${profile.name}`;
                  }}
                />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-2">{profile.name}</h4>
              <p className="text-gray-500 mb-8">{profile.subtitle}</p>
              <div className="mt-auto flex items-center gap-2 text-accent font-bold uppercase tracking-wider text-sm group-hover:text-primary transition-colors">
                View on {profile.name} <ExternalLink size={16} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
