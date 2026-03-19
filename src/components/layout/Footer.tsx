import { Truck, Facebook, Instagram, Twitter, Linkedin, Youtube, ChevronRight, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PinterestIcon } from '../icons/PinterestIcon';

const socialLinks = [
  { Icon: Facebook, href: "https://www.facebook.com/firstfastpackersandmovers" },
  { Icon: Instagram, href: "https://www.instagram.com/rohkumar151?utm_source=qr&igsh=MWNpYTU2NjVvdjk4bA%3D%3D" },
  { Icon: Twitter, href: "https://x.com/FirstFastPacke1?s=09" },
  { Icon: PinterestIcon, href: "https://in.pinterest.com/firstandfastpackersmovers/?invite_code=b53bcc3632b745e783a4ac53c8da3780&sender=1042161307429843231" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/rohit-kumar-73a982301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
  { Icon: Youtube, href: "https://www.youtube.com/@firstfastpackersandmovers6394" },
];

export const Footer = () => (
  <footer className="bg-primary text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <div>
        <div className="mb-6">
          <img 
            src="/gallery/logo.png" 
            alt="First & Fast Packers and Movers" 
            className="h-16 w-auto object-contain"
          />
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Your trusted partner for seamless relocation. We ensure your belongings reach their destination safely and on time.
        </p>
        <div className="flex gap-4">
          {socialLinks.map(({ Icon, href }, i) => (
            <a 
              key={i} 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-6 border-b border-accent w-fit pb-1">Quick Links</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          {['Home', 'About Us', 'Our Services',  'Certificates', 'Branches'].map((link) => (
            <li key={link}>
              <Link to={`/${link.toLowerCase().replace(' ', '')}`} className="hover:text-accent transition-colors flex items-center gap-2">
                <ChevronRight size={14} /> {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-lg font-bold mb-6 border-b border-accent w-fit pb-1">Our Services</h4>
        <ul className="space-y-4 text-gray-400 text-sm">
          {['Household Shifting', 'Office Shifting', 'Vehicle Transport', 'Logistics Services', 'Packing & Unpacking'].map((service) => (
            <li key={service} className="flex items-center gap-2">
              <ChevronRight size={14} /> {service}
            </li>
          ))}
        </ul>
      </div>

     

      <div>
        <h4 className="text-lg font-bold mb-6 border-b border-accent w-fit pb-1">Contact Info</h4>
        <div className="space-y-4 text-gray-400 text-sm">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-accent shrink-0 mt-1" />
            <p>Indirapuram, Ghaziabad, Uttar Pradesh</p>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-accent shrink-0" />
            <p>8076077865 / 9953569512</p>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-accent shrink-0" />
            <p className="break-all">first.fastpackersmovers@gmail.com</p>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-accent shrink-0" />
            <p className="break-all">firstandfastpackersmovers@gmail.com</p>
          </div>
          
          <div className="pt-6 border-t border-white/5 mt-6">
            <h5 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">Language Translate</h5>
            <div id="google_translate_element" className="google-translate-container" />
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
        <p>© 2026 First & Fast Packers and Movers. All rights reserved.</p>
        <span className="hidden md:inline text-white/10">|</span>
        <p>
          Design & Development By{' '}
          <a 
            href="https://www.webworldhub.co.in/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent hover:text-white transition-colors font-medium"
          >
            Web Wolrd Hub
          </a>
        </p>
      </div>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
      </div>
    </div>
  </footer>
);
