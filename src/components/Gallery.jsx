import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

const images = [
  { src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', label: 'The Façade', size: 'large' },
  { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80', label: 'The Azure Pool', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80', label: 'Grand Atrium', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', label: 'The Menu', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80', label: 'The Ritual Spa', size: 'large' },
  { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80', label: 'Twilight Lounge', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80', label: 'The Courtyard', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80', label: 'Heritage Wing', size: 'small' },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="sand-section py-40 px-6 md:px-12 relative overflow-hidden">
       {/* Background Text */}
       <h2 className="absolute top-20 right-10 text-[15rem] font-black text-charcoal/[0.01] leading-none select-none pointer-events-none uppercase">
        Odyssey
      </h2>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">
              Perspective
            </span>
            <h2 className="font-heading text-charcoal text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter">
              The Visual <br />
              <span className="font-light italic text-copper/80">Narrative.</span>
            </h2>
          </div>
          <p className="text-charcoal/50 text-xl max-w-sm leading-relaxed font-light italic">
             Every corner is a canvas. Every shadow, a secret worth keeping.
          </p>
        </div>

        {/* Custom Asymmetric Masonry */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              onClick={() => setSelected(img)}
              className={`group relative overflow-hidden rounded-asymmetric cursor-pointer ${
                img.size === 'large' ? 'col-span-2 row-span-2' : 'col-span-1'
              }`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover min-h-[300px] transition-transform duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              {/* Minimal Hover UI */}
              <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full bg-sand/90 backdrop-blur-sm flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                    <Maximize2 size={24} className="text-charcoal" />
                 </div>
              </div>
              
              <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                 <span className="bg-charcoal text-sand px-4 py-2 text-[10px] uppercase font-black tracking-widest rounded-full">
                    {img.label}
                 </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/95 z-[100] flex items-center justify-center p-8 md:p-12 cursor-pointer"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-10 right-10 text-sand/50 hover:text-copper transition-colors">
               <X size={40} />
            </button>
            <motion.div 
               initial={{ scale: 0.9, y: 50 }}
               animate={{ scale: 1, y: 0 }}
               className="relative max-w-6xl w-full"
            >
              <img
                src={selected.src.replace('w=800', 'w=1600').replace('w=600', 'w=1600')}
                alt={selected.label}
                className="w-full h-auto max-h-[80vh] object-contain rounded-asymmetric shadow-2xl"
              />
              <div className="mt-8 text-center">
                 <span className="text-copper uppercase tracking-[0.5em] text-xs font-black">{selected.label} — {selected.size === 'large' ? 'Prime Perspective' : 'Detail Study'}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

