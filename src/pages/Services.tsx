import { Services as ServicesSection } from '../components/sections/Services';
import { ContactForm } from '../components/sections/ContactForm';

const Services = () => (
  <div className="pt-20">
    <section className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Services</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Comprehensive relocation solutions tailored to your specific needs.
        </p>
      </div>
    </section>
    <ServicesSection />
    <ContactForm />
  </div>
);

export default Services;
