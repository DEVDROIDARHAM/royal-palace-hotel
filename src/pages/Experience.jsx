import { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Droplets, Utensils, Waves, ArrowDown
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const experiences = [
  {
    id: '01',
    title: 'The Alabaster Spa',
    tagline: 'Silence is the Ultimate Luxury.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80',
    description: 'A subterranean sanctuary carved from local bone-white limestone. Featuring thermal pools infused with essential minerals from the high valley.',
    accent: 'bg-sage/10',
    icon: Droplets
  },
  {
    id: '02',
    title: 'Azure Infinity',
    tagline: 'Where the Horizon Begins.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1200&q=80',
    description: 'A gravity-defying pool suspended over the cliffside. The water meets the sky in a seamless union of silver and blue.',
    accent: 'bg-sage/20',
    icon: Waves
  },
  {
    id: '03',
    title: 'The Cedar Room',
    tagline: 'Artisanal Gastronomy.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80',
    description: 'Curated by Michelin orchestrators, the Cedar Room celebrates the terroir of the region through smoke, fire, and fermentation.',
    accent: 'bg-sage/10',
    icon: Utensils
  }
];

const ExperienceCard = ({ exp, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`relative flex flex-col md:flex-row gap-12 items-center py-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
    >
      <div className="w-full md:w-1/2 relative">
        <div className={`absolute -inset-4 bg-copper/10 rounded-asymmetric -z-10`} />
        <div className="overflow-hidden rounded-asymmetric aspect-[4/5] md:aspect-square border border-charcoal/5 shadow-xl">
           <img 
             src={exp.image} 
             alt={exp.title} 
             className="w-full h-full object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
           />
        </div>
        <div className="absolute -bottom-8 -right-8 bg-copper text-charcoal p-8 rounded-full hidden md:block shadow-2xl">
           <exp.icon size={32} />
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <span className="text-copper font-black text-5xl mb-6 block opacity-20">{exp.id}.</span>
        <h2 className="font-heading text-charcoal text-4xl md:text-6xl font-black mb-6 leading-tight">
          {exp.title}
        </h2>
        <p className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-8">
          {exp.tagline}
        </p>
        <p className="text-charcoal/60 text-xl font-light italic leading-relaxed mb-12">
          {exp.description}
        </p>
        <button className="flex items-center gap-4 text-charcoal hover:text-copper transition-colors duration-300 group">
           <span className="text-[10px] uppercase font-black tracking-widest">Discover More</span>
           <div className="w-12 h-px bg-charcoal/20 group-hover:w-20 group-hover:bg-copper transition-all duration-500" />
        </button>
      </div>
    </motion.div>
  );
};

export default function Experience() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen sand-section selection:bg-copper selection:text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 opacity-40">
           <img 
             src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80" 
             className="w-full h-full object-cover grayscale" 
             alt="Experience" 
           />
        </div>
        
        <div className="relative z-10 text-center px-6">
           <motion.span 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-6 block"
           >
              Transcending
           </motion.span>
           <motion.h1 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1.2 }}
             className="font-heading text-sand text-6xl md:text-[12rem] font-black leading-[0.7] tracking-tighter"
           >
              The <br />
              <span className="italic font-light text-copper text-[0.8em]">Experience.</span>
           </motion.h1>
        </div>

        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
           className="absolute bottom-12 flex flex-col items-center gap-4 text-sand/40"
        >
           <div className="w-px h-16 bg-gradient-to-t from-copper/50 to-transparent" />
           <ArrowDown size={16} className="animate-bounce text-copper" />
        </motion.div>
      </section>

      {/* ── MANIFESTO ── */}
      <section className="py-32 bg-sand relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-copper/5 -skew-x-12 translate-x-1/2" />
         <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
            <h2 className="text-copper text-[10px] uppercase tracking-[0.6em] font-black mb-12">The Philosophy of Presence</h2>
            <p className="font-heading text-charcoal text-3xl md:text-5xl font-light italic leading-tight max-w-4xl mx-auto">
              "We believe true luxury is not found in the addition of things, but in the removal of noise. Here, every scent, sound, and surface is curated to return you to yourself."
            </p>
         </div>
      </section>

      {/* ── EXPERIENCES LIST ── */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </section>

      {/* ── TIMELINE CONCEPT ── */}
      <section className="py-40 bg-charcoal text-sand relative overflow-hidden">
         <div className="absolute bottom-0 left-0 w-full h-px bg-sand/5" />
         <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24">
               <div>
                  <span className="text-copper font-black text-[10px] uppercase tracking-widest block mb-4">A Ritual of Living</span>
                  <h2 className="font-heading text-5xl md:text-8xl font-black tracking-tighter leading-[0.8]">
                     The Cycle of <br />
                     <span className="italic font-light text-copper">One Day.</span>
                  </h2>
               </div>
               <p className="text-sand/40 max-w-sm font-light italic mt-8 md:mt-0">
                  From the first silver light on the lake to the final ember in the hearth.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
               {[
                 { time: '06:00', label: 'Silver Sunrise', desc: 'Yoga on the suspended deck.' },
                 { time: '13:00', label: 'The Orchard Lunch', desc: 'Dining amidst the blooming trees.' },
                 { time: '17:00', label: 'Ritual of Water', desc: 'Private mineral bath transition.' },
                 { time: '21:00', label: 'Star-Gazing', desc: 'Stories by the obsidian fire pit.' }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ y: -10 }}
                   className="border-l border-sand/10 pl-8 pb-12"
                 >
                    <span className="text-copper font-black text-2xl mb-4 block">{item.time}</span>
                    <h3 className="text-sand font-black text-xs uppercase tracking-widest mb-4">{item.label}</h3>
                    <p className="text-sand/40 text-sm font-light italic">{item.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
