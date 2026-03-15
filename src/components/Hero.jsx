import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Parallax Background with Grain Overlay */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 bg-grain"
      >
        <img
            src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1280&q=80"
            alt="Royal Palace"
            className="w-full h-full object-cover grayscale"
          />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal" />
      </motion.div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[15%] w-64 h-64 border border-copper/20 rounded-full"
        />
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            x: [0, 20, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[25%] left-[10%] w-48 h-48 border border-sand/10 rounded-asymmetric"
        />
        <div className="absolute top-[40%] left-[5%] w-1 h-32 bg-copper/10 -rotate-45" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ opacity }}
          className="flex flex-col items-center lg:items-start"
        >
          {/* Decorative tag */}
          <span className="text-copper uppercase tracking-[0.4em] text-xs font-bold mb-6 block bg-copper/10 px-4 py-1.5 rounded-full">
            The Royal Palace 
          </span>

          {/* Massive Headline with Tilt */}
          <div className="relative inline-block transform -rotate-2">
            <h1 className="font-heading text-sand text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter">
              Silence<span className="text-copper">.</span><br />
              <span className="font-light italic ml-0 lg:ml-20">Sophistication.</span>
            </h1>
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="font-body text-sand/90 text-2xl md:text-3xl font-light leading-relaxed">
              Surrender to something extraordinary.
            </p>
            
            <p className="text-sand/50 text-lg mt-6 leading-loose max-w-lg mx-auto lg:ml-0 font-light">
               Each room tells a story. Yours begins in a sanctuary designed for those who seek the sublime.
            </p>

            {/* CTA Buttons - Swapped Styles */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 mt-12">
              <a
                href="#booking"
                className="group relative border-2 border-copper text-copper px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-copper hover:text-charcoal transition-all duration-500 rounded-sm overflow-hidden"
              >
                <span className="relative z-10">Reserve Experience</span>
                <motion.div 
                   initial={false}
                   whileHover={{ x: '100%' }}
                   className="absolute inset-0 bg-copper -translate-x-full transition-transform duration-500"
                />
              </a>
              <a
                href="#rooms"
                className="text-sand hover:text-copper px-2 py-4 text-sm uppercase tracking-widest font-bold transition-all duration-300 relative group overflow-hidden"
              >
                <span>Browse The Collection</span>
                <span className="absolute bottom-3 left-0 w-full h-px bg-copper/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Progress / Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent to-copper/50 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 80, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-copper"
          />
        </div>
        <span className="text-copper/40 text-[10px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
      </motion.div>
    </section>
  );
}

