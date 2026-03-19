import { motion } from 'motion/react';
import { CheckCircle2, Mail, Instagram, Twitter, Youtube, Facebook, Linkedin } from 'lucide-react';
import { PinterestIcon } from '../icons/PinterestIcon';

const socialLinks = [
  { Icon: Facebook, href: "https://www.facebook.com/firstfastpackersandmovers" },
  { Icon: Instagram, href: "https://www.instagram.com/rohkumar151?utm_source=qr&igsh=MWNpYTU2NjVvdjk4bA%3D%3D" },
  { Icon: Twitter, href: "https://x.com/FirstFastPacke1?s=09" },
  { Icon: PinterestIcon, href: "https://in.pinterest.com/firstandfastpackersmovers/?invite_code=b53bcc3632b745e783a4ac53c8da3780&sender=1042161307429843231" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/rohit-kumar-73a982301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
  { Icon: Youtube, href: "https://www.youtube.com/@firstfastpackersandmovers6394" },
];

export const TopHeader = () => (
  <div className="bg-primary text-white py-2 px-4 hidden md:block sticky top-0 z-50 border-b border-white/10">
    <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
      <div className="flex gap-4">
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-accent" /> GST No. 09GRBPK3509Q1Z8</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-accent" /> UDYAM-UP-28-0044082</span>
      </div>
      <div className="flex items-center gap-6">
        <a href="mailto:first.fastpackersmovers@gmail.com" className="flex items-center gap-1 hover:text-accent transition-colors">
          <Mail size={14} /> first.fastpackersmovers@gmail.com
        </a>
        <a href="mailto:firstandfastpackersmovers@gmail.com" className="flex items-center gap-1 hover:text-accent transition-colors">
          <Mail size={14} /> firstandfastpackersmovers@gmail.com
        </a>
        <div className="flex items-center gap-3">
          <a href="tel:8076077865" className="hover:text-accent transition-colors">8076077865</a>
          <span>/</span>
          <a href="tel:9953569512" className="hover:text-accent transition-colors">9953569512</a>
        </div>
        <div className="flex gap-3">
          {socialLinks.map(({ Icon, href }, i) => (
            <motion.a 
              key={i} 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#D4A017' }}
              className="transition-colors"
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </div>
);
