import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const quickLinks = [
  { name: 'Collection', href: '#rooms' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'Heritage', href: '#contact' },
  { name: 'Stories', href: '#contact' }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-charcoal text-sand pt-32 pb-12 overflow-hidden relative">
      {/* Ambient background effect */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-copper/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <h3 className="font-heading text-4xl md:text-5xl font-black mb-8">
              Royal Palace<span className="text-copper">.</span>
            </h3>
            <p className="text-sand/40 leading-loose text-lg font-light max-w-md italic">
              "A heritage of hushed luxury, where every stone tells a story of elegance. Since 1987, the destination for the discerning."
            </p>
            
            <div className="mt-12 flex gap-4">
               {[Instagram, Facebook, Twitter].map((Icon, i) => (
                 <motion.a
                   key={i}
                   href="#"
                   whileHover={{ scale: 1.2, rotate: 15, color: '#b87333' }}
                   className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-sand/40 transition-colors duration-300"
                 >
                   <Icon size={20} />
                 </motion.a>
               ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-10">
              The Directory
            </h4>
            <ul className="space-y-6">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group relative text-sand/60 hover:text-copper text-lg font-light transition-colors duration-300"
                  >
                    <span>{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-full h-px bg-copper scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connection */}
          <div className="md:col-span-4">
            <h4 className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-10">
              The Residency
            </h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-copper/60" />
                </div>
                <span className="text-sand/60 font-light leading-relaxed">
                  123 Royal Avenue, <br /> Islamabad, PK
                </span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                 <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-copper/40 transition-colors duration-500">
                  <Phone size={18} className="text-copper/60" />
                </div>
                <span className="text-sand/60 font-light group-hover:text-copper transition-colors duration-300">
                  +92 51 123 4567
                </span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                 <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-copper/40 transition-colors duration-500">
                  <Mail size={18} className="text-copper/60" />
                </div>
                <span className="text-sand/60 font-light group-hover:text-copper transition-colors duration-300">
                  curator@royalpalace.pk
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-32 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.3em] font-black text-white/20">
             <a href="#" className="hover:text-copper transition-colors duration-300">Privacy</a>
             <a href="#" className="hover:text-copper transition-colors duration-300">Terms</a>
             <a href="#" className="hover:text-copper transition-colors duration-300">Cookies</a>
          </div>

          <p className="text-white/10 text-[10px] uppercase tracking-[0.4em] font-black text-center md:text-right">
            &copy; {currentYear} Royal Palace Residency. Crafted for the sublime.
          </p>
        </div>
      </div>
    </footer>
  );
}

