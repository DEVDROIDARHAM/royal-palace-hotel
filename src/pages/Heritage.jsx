import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Heritage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen sand-section selection:bg-copper selection:text-charcoal">
      <Navbar />

      {/* ── EDITORIAL HERO ── */}
      <section className="relative pt-48 pb-32 px-6 md:px-12 bg-sand">
        <div className="max-w-[1400px] mx-auto">
           <div className="flex flex-col md:flex-row items-baseline justify-between mb-20">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-charcoal font-black text-[10px] uppercase tracking-[0.6em]"
              >
                The Archives
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-charcoal/20 font-light italic"
              >
                EST. 1924 — REIMAGINED 2024
              </motion.span>
           </div>

           <div className="border-t border-b border-charcoal/10 py-20 relative overflow-hidden">
              <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="font-heading text-charcoal text-6xl md:text-[14rem] font-black leading-[0.7] tracking-tighter text-center"
              >
                 Heritage <br />
                 <span className="italic font-light text-copper text-[0.8em]">& Legacy.</span>
              </motion.h1>
              
              {/* Floating Vertical Text */}
              <div className="absolute right-0 top-0 h-full flex items-center hidden xl:flex">
                 <span className="text-[10px] font-black uppercase tracking-[1em] text-charcoal/5 rotate-90 whitespace-nowrap">
                   SILENCE - SOPHISTICATION - STORY
                 </span>
              </div>
           </div>
        </div>
      </section>

      {/* ── MANIFESTO BLOCK ── */}
      <section className="py-24 bg-charcoal text-sand relative">
         <div className="max-w-[900px] mx-auto px-6 text-center">
            <Quote size={48} className="text-copper mx-auto mb-12 opacity-40" />
            <p className="text-3xl md:text-5xl font-light italic leading-tight mb-16">
              "We do not inherit the past; we curate the future. Our architecture is not a monument to yesterday, but a living vessel for the memories of tomorrow."
            </p>
            <div className="flex flex-col items-center">
               <span className="text-copper font-black text-[10px] uppercase tracking-widest">Elena Rostova</span>
               <span className="text-sand/20 text-[10px] uppercase tracking-widest mt-2">Chief Curator of Heritage</span>
            </div>
         </div>
      </section>

      {/* ── ARCHITECTURAL REVEAL ── */}
      <section className="py-40 px-6 md:px-12 bg-sand">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
           <div className="md:col-span-5">
              <span className="text-copper font-black text-[10px] uppercase tracking-widest mb-8 block">The Blueprint</span>
              <h2 className="font-heading text-charcoal text-5xl md:text-7xl font-black mb-12 leading-[0.8]">
                 Brutalism <br />
                 <span className="italic font-light text-copper">Softened.</span>
              </h2>
              <p className="text-charcoal/60 text-xl font-light italic leading-relaxed mb-12">
                 The original 1920s structure was a masterclass in geometric rigor. In the 2024 restoration, we preserved the raw concrete and limestone, but introduced softness through hand-loomed textiles and kinetic light installations.
              </p>
              <div className="grid grid-cols-2 gap-8">
                 <div>
                    <span className="text-charcoal font-black text-2xl block border-b border-copper/20 pb-2">12,400</span>
                    <span className="text-charcoal/40 text-[10px] uppercase tracking-widest mt-2 block">Slab of Limestone</span>
                 </div>
                 <div>
                    <span className="text-charcoal font-black text-2xl block border-b border-copper/20 pb-2">1904</span>
                    <span className="text-charcoal/40 text-[10px] uppercase tracking-widest mt-2 block">Origin of the Vault</span>
                 </div>
              </div>
           </div>
           
           <div className="md:col-span-7 relative">
              <div className="absolute -inset-10 bg-copper/5 rounded-full blur-3xl -z-10" />
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="rounded-asymmetric overflow-hidden aspect-[4/3] shadow-2xl"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80" 
                   className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000" 
                   alt="Heritage Architecture" 
                 />
              </motion.div>
           </div>
        </div>
      </section>

      {/* ── LEGACY TIMELINE ── */}
      <section className="py-40 sand-section px-6 md:px-12 overflow-hidden">
         <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col items-center mb-32">
               <h2 className="font-heading text-charcoal text-6xl md:text-9xl font-black tracking-tighter mb-4 text-center">Chronicle.</h2>
               <div className="w-24 h-px bg-copper" />
            </div>

            <div className="space-y-40">
               {[
                 { year: '1924', title: 'The Inaugural Voyage', desc: 'The first brick was laid by Baron Von Eldrich under a blood-moon sky. A promise of silence was etched into the foundation.' },
                 { year: '1958', title: 'The Gilded Decline', desc: 'A period of bohemian surrender. The hotel became a sanctuary for the era’s most radical poets and designers.' },
                 { year: '2024', title: 'The Great Awakening', desc: 'A complete architectural rebirth. Every stone curated, every shadow optimized for modern digital nomads and dreamers.' }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.95 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   className={`flex flex-col ${i % 2 !== 0 ? 'md:items-end text-center md:text-right' : 'text-center md:text-left'} max-w-2xl mx-auto md:mx-0 ${i % 2 !== 0 ? 'md:ml-auto' : ''}`}
                 >
                    <span className="text-copper font-black text-8xl md:text-[12rem] opacity-10 mb-[-1.5em] md:mb-[-1em] block font-heading">{item.year}</span>
                    <h3 className="text-charcoal text-3xl font-black mb-6 uppercase tracking-tight">{item.title}</h3>
                    <p className="text-charcoal/40 text-xl font-light italic leading-relaxed">{item.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
