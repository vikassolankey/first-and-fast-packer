import { ContactForm } from '../components/sections/ContactForm';

const Contact = () => (
  <div className="pt-20">
    <section className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Contact Us</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Have questions? We're here to help you with your next move.
        </p>
      </div>
    </section>
    <ContactForm />
  </div>
);

export default Contact;
