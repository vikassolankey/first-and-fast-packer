import { motion } from 'motion/react';
import { Package, Building2, Car, Truck, ShieldCheck, ChevronRight } from 'lucide-react';

export const Services = ({ onOpenQuote }: { onOpenQuote?: () => void }) => {
  const services = [
    {
      title: "Household Shifting",
      desc: "Safe and secure relocation of your home essentials with professional packing.",
      icon: <Package className="text-accent" size={32} />,
      img: "https://images.pexels.com/photos/7464476/pexels-photo-7464476.jpeg"
    },
    {
      title: "Office Shifting",
      desc: "Efficient office relocation services to minimize downtime and ensure safety.",
      icon: <Building2 className="text-accent" size={32} />,
      img: "https://tse3.mm.bing.net/th/id/OIP.c7NBpYb3NQIAvTY-C969_wHaD-?w=889&h=477&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      title: "Vehicle Transport",
      desc: "Specialized carriers for safe transport of your cars and bikes across India.",
      icon: <Car className="text-accent" size={32} />,
      img: "https://img.freepik.com/premium-photo/car-carrier-transporter-truck-road-auto-vehicles-hauler-driveway-european-transport-logistics-haulage-work-transportation-heavy-haul-trailer-with-driver-highway_250132-7874.jpg?w=2000"
    },
    {
      title: "Logistics Services",
      desc: "End-to-end supply chain and logistics solutions for businesses of all sizes.",
      icon: <Truck className="text-accent" size={32} />,
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Packing & Unpacking",
      desc: "High-quality packing materials and expert handling for maximum protection.",
      icon: <ShieldCheck className="text-accent" size={32} />,
      img: "https://images.pexels.com/photos/4498124/pexels-photo-4498124.jpeg"
    }
  ];

  return (
    <section className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary">Premium Moving Services</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
              onClick={onOpenQuote}
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8">
                <div className="mb-4">{service.icon}</div>
                <h4 className="text-2xl font-bold text-primary mb-3">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                <button className="text-primary font-bold flex items-center gap-2 group-hover:text-accent transition-colors">
                  Get Quote <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
