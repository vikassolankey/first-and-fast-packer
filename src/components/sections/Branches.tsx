import { MapPin, ChevronRight } from 'lucide-react';

export const Branches = () => (
  <section className="py-24 bg-bg-light">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Locations</h2>
          <h3 className="text-4xl font-bold text-primary mb-8">Visit Our Branches</h3>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md flex items-start gap-4">
              <MapPin className="text-accent mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg text-primary">Indirapuram, Ghaziabad</h4>
                <p className="text-gray-500">Plot No.711/12 G,  Nearby Siddhida Associates Nyay Khand I, Indirapuram, Ghaziabad, Uttar Pradesh 201014</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md flex items-start gap-4">
              <MapPin className="text-accent mt-1" size={24} />
              <div>
                <h4 className="font-bold text-lg text-primary">Baghpat, Uttar Pradesh</h4>
                <p className="text-gray-500">House No. 319 Ground Floor S/O Raghuvir Singh Village Sunehra Khekra Block Major Road District Baghpat 250101 Uttar Pradesh India</p>
              </div>
            </div>
          </div>
          <button className="mt-10 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-accent hover:text-primary transition-all flex items-center gap-2">
            View on Map <ChevronRight size={20} />
          </button>
        </div>
        <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.838960559471!2d77.3686!3d28.634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56340000001%3A0x88989a0665f9797d!2sIndirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710750000000!5m2!1sen!2sin" 
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
);
