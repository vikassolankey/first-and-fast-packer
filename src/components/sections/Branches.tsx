import { MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const branches = [
  {
    city: "Indirapuram, Ghaziabad",
    address: "Plot No.711/12 G, Nearby Siddhida Associates Nyay Khand I, Indirapuram, Ghaziabad, Uttar Pradesh 201014",
  },
  {
    city: "Baghpat, Uttar Pradesh",
    address: "House No. 319 Ground Floor S/O Raghuvir Singh Village Sunehra Khekra Block Major Road District Baghpat 250101 Uttar Pradesh India",
  },
  {
    city: "Harola, Noida (Branch 1)",
    address: "Ground Floor Sharma Market, Near Mahila Park, Shree Jee Complex, Harola, Noida-201301, Uttar Pradesh",
  },
  {
    city: "Harola, Noida (Branch 2)",
    address: "Ground Floor Near Baba Market Harola, Noida, Gautam Buddha Nagar-201301, Uttar Pradesh, India",
  }
];

export const Branches = () => (
  <section className="py-24 bg-bg-light">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Our Locations</h2>
        <h3 className="text-4xl font-bold text-primary">Visit Our Branches</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {branches.map((branch, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-start gap-4 hover:shadow-lg transition-shadow border border-gray-100">
            <div className="bg-accent/10 p-3 rounded-xl text-accent">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg text-primary mb-2 leading-tight">{branch.city}</h4>
              <p className="text-gray-500 text-sm line-clamp-3">{branch.address}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link 
          to="/branches" 
          className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-accent hover:text-primary transition-all group"
        >
          View All Branch Details 
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  </section>
);

