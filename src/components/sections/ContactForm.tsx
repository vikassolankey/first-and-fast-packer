import { Phone, Mail, MessageCircle } from 'lucide-react';

export const ContactForm = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-primary rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-12 lg:p-20 text-white">
          <h2 className="text-accent font-bold uppercase tracking-widest mb-2">Get in Touch</h2>
          <h3 className="text-4xl font-bold mb-8">Request a Free Quote</h3>
          <p className="text-gray-400 mb-12">Fill out the form and our team will get back to you within 24 hours with a customized moving plan.</p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/10">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Call Us</p>
                <p className="text-lg font-bold">8076077865 / 9953569512</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/10">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Us</p>
                <p className="text-lg font-bold">first.fastpackersmovers@gmail.com</p>
                <p className="text-lg font-bold">firstandfastpackersmovers@gmail.com</p>
              </div>
            </div>
          </div>

          <a 
            href="https://wa.me/c/918076077865" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
          >
            <MessageCircle size={24} /> WhatsApp Catalog
          </a>
        </div>

        <div className="lg:w-1/2 bg-white p-12 lg:p-20">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" className="w-full px-6 py-4 bg-bg-light rounded-xl border-none focus:ring-2 focus:ring-accent outline-none" />
              <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 bg-bg-light rounded-xl border-none focus:ring-2 focus:ring-accent outline-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input type="text" placeholder="Moving From" className="w-full px-6 py-4 bg-bg-light rounded-xl border-none focus:ring-2 focus:ring-accent outline-none" />
              <input type="text" placeholder="Moving To" className="w-full px-6 py-4 bg-bg-light rounded-xl border-none focus:ring-2 focus:ring-accent outline-none" />
            </div>
            <textarea placeholder="Your Message" rows={4} className="w-full px-6 py-4 bg-bg-light rounded-xl border-none focus:ring-2 focus:ring-accent outline-none resize-none"></textarea>
            <button className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-accent hover:text-primary transition-all shadow-xl">
              Send Request
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);
