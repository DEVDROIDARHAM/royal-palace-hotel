import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { Award, Users, Calendar, MapPin, Quote } from 'lucide-react';

const stats = [
  { icon: Calendar, value: 37, suffix: '+', label: 'Years of Excellence' },
  { icon: Users, value: 50, suffix: 'k+', label: 'Happy Guests' },
  { icon: MapPin, value: 120, suffix: '+', label: 'Luxury Rooms' },
  { icon: Award, value: 15, suffix: '', label: 'Industry Awards' },
];

function Counter({ value, inView }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (inView) {
      let startTime;
      const duration = 2000;
      
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) requestAnimationFrame(animate);
      };
      
      requestAnimationFrame(animate);
    }
  }, [value, inView]);

  return <span>{count}</span>;
}

export default function Stats() {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-40 stats-section overflow-hidden"
    >
      {/* Structural Diagonal Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="0" y1="100" x2="100" y2="0" stroke="var(--color-copper)" strokeWidth="0.1" />
        <line x1="20" y1="100" x2="100" y2="20" stroke="var(--color-copper)" strokeWidth="0.1" />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          {/* Left: Headline & Quote */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
             <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">
              The Heritage
            </span>
            <h2 className="font-heading text-sand text-5xl md:text-7xl font-black leading-none mb-12">
              Decades of <br />
              <span className="text-copper/80 italic font-light">Distinction.</span>
            </h2>
            
            <div className="relative pl-12 border-l border-copper/20 py-4">
              <Quote className="absolute top-0 left-0 text-copper/20" size={32} />
              <p className="text-sand/60 text-xl font-light italic leading-relaxed">
                "The Royal Palace isn't just a stay; it's an heirloom experience. Every corridor breathes history and hushed luxury."
              </p>
              <footer className="mt-4 text-copper uppercase tracking-widest text-xs font-bold">— Elena Rostova, Curator</footer>
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-16 relative">
            {/* Visual connector */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-px h-full bg-gradient-to-b from-transparent via-copper/10 to-transparent" />
                <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-copper/10 to-transparent" />
            </div>

            {stats.map(({ icon: Icon, value, suffix, label }, i) => (
              <motion.div 
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center relative z-10"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-copper/10 bg-charcoal/50 backdrop-blur-sm mb-6 group hover:border-copper/40 transition-colors duration-500">
                  <Icon size={32} className="text-copper/40 group-hover:text-copper transition-colors duration-500" strokeWidth={1} />
                </div>
                <div className="font-heading text-sand text-5xl md:text-6xl font-black mb-3">
                  <Counter value={value} inView={inView} />{suffix}
                </div>
                <p className="text-sand/30 uppercase tracking-[0.2em] text-[10px] font-black">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Diagonal Bottom Divider */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-offwhite skew-y-2 translate-y-16" />
    </section>
  );
}

