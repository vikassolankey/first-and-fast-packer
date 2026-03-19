import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const Branches = () => {
  const branches = [
    {
      city: "Indirapuram, Ghaziabad",
      address: "Plot No.711/12 G, Nearby Siddhida Associates Nyay Khand I, Indirapuram, Ghaziabad, Uttar Pradesh 201014",
      phones: ["+91 8076077865", "+91 9953569512"],
      emails: ["first.fastpackersmovers@gmail.com", "firstandfastpackersmovers@gmail.com"],
      timing: "Open 24/7",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.838960559471!2d77.3686!3d28.634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56340000001%3A0x88989a0665f9797d!2sIndirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710750000000!5m2!1sen!2sin"
    },
    {
      city: "Baghpat, Uttar Pradesh",
      address: "House No. 319 Ground Floor S/O Raghuvir Singh Village Sunehra Khekra Block Major Road District Baghpat 250101 Uttar Pradesh India",
      phones: ["+91 8076077865", "+91 9953569512"],
      emails: ["first.fastpackersmovers@gmail.com", "firstandfastpackersmovers@gmail.com"],
      timing: "Open 24/7",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3493.5746726543177!2d77.26573867530666!3d28.851722875533165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390da6526139e5b7%3A0x6d97e2f5b3365856!2sKhekra%2C%20Uttar%20Pradesh%20250101!5e0!3m2!1sen!2sin!4v1710750500000!5m2!1sen!2sin"
    },
    {
      city: "Harola, Noida (Branch 1)",
      address: "Ground Floor Sharma Market, Near Mahila Park, Shree Jee Complex, Harola, Noida-201301, Uttar Pradesh",
      phones: ["+91 8076077865", "+91 9953569512"],
      emails: ["first.fastpackersmovers@gmail.com", "firstandfastpackersmovers@gmail.com"],
      timing: "Open 24/7",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.101683294884!2d77.3283!3d28.596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56340000001%3A0x88989a0665f9797d!2sHarola%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710750000000!5m2!1sen!2sin"
    },
    {
      city: "Harola, Noida (Branch 2)",
      address: "Ground Floor Near Baba Market Harola, Noida, Gautam Buddha Nagar-201301, Uttar Pradesh, India",
      phones: ["+91 8076077865", "+91 9953569512"],
      emails: ["first.fastpackersmovers@gmail.com", "firstandfastpackersmovers@gmail.com"],
      timing: "Open 24/7",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.101683294884!2d77.3283!3d28.596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56340000001%3A0x88989a0665f9797d!2sHarola%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710750500000!5m2!1sen!2sin"
    }
  ];

  return (
    <div className="pt-20">
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Our Branches
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Find us across multiple locations. We are always ready to serve you better with our dedicated branch offices.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-24">
            {branches.map((branch, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2 w-full"
                >
                  <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                    Branch {index + 1}
                  </div>
                  <h2 className="text-4xl font-bold text-primary mb-8">{branch.city}</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-xl shadow-sm text-accent">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                        <p className="text-gray-600 leading-relaxed">{branch.address}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Phone</h4>
                        {branch.phones.map((phone, i) => (
                          <div key={i} className="flex items-start gap-4 mb-2">
                            <div className="bg-white p-3 rounded-xl shadow-sm text-accent">
                              <Phone size={24} />
                            </div>
                            <p className="text-gray-600">{phone}</p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Timing</h4>
                        <div className="flex items-start gap-4">
                          <div className="bg-white p-3 rounded-xl shadow-sm text-accent">
                            <Clock size={24} />
                          </div>
                          <p className="text-gray-600">{branch.timing}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Email</h4>
                      {branch.emails.map((email, i) => (
                        <div key={i} className="flex items-start gap-4 mb-2">
                          <div className="bg-white p-3 rounded-xl shadow-sm text-accent">
                            <Mail size={24} />
                          </div>
                          <p className="text-gray-600">{email}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-accent hover:text-primary transition-all shadow-lg inline-flex items-center gap-2"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2 w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white relative z-10"
                >
                  <iframe 
                    src={branch.mapUrl}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    title={`${branch.city} Map`}
                  ></iframe>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Branches;
