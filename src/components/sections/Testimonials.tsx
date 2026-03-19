import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    { name: "Amit Sharma", text: "Very good service, luggage reached safely from Delhi to Bangalore.", rating: 5 },
    { name: "Priya Singh", text: "Excellent staff behavior and professional packing. Highly recommended!", rating: 5 },
    { name: "Rahul Verma", text: "Best service Noida to Mumbai. Timely delivery and no damage.", rating: 5 },
    { name: "Sneha Kapoor", text: "Safe delivery from Mumbai to Goa. The team was very helpful.", rating: 5 },
    { name: "Vikram Malhotra", text: "Smooth transition from Gurgaon to Pune. Highly professional team.", rating: 5 },
    { name: "Ananya Iyer", text: "Best packers and movers in Indirapuram. Very careful with fragile items.", rating: 5 }
  ];

  // Duplicate for seamless marquee
  const marqueeItems = [...reviews, ...reviews];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
        <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Reviews</h2>
        <h3 className="text-4xl font-bold text-primary">What Our Clients Say</h3>
      </div>

      <div className="relative flex">
        <motion.div 
          animate={{ x: [0, "-50%"] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-8 whitespace-nowrap"
        >
          {marqueeItems.map((rev, i) => (
            <div 
              key={i}
              className="bg-bg-light p-10 rounded-[2.5rem] shadow-lg min-w-[350px] md:min-w-[450px] relative flex flex-col whitespace-normal"
            >
              <Quote className="text-accent/20 absolute top-8 right-8" size={60} />
              <div className="flex text-accent mb-6">
                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 italic mb-8 text-lg leading-relaxed">"{rev.text}"</p>
              <div className="mt-auto">
                <h4 className="font-bold text-primary text-xl">— {rev.name}</h4>
                <p className="text-accent text-sm font-semibold uppercase tracking-wider mt-1">Verified Customer</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
