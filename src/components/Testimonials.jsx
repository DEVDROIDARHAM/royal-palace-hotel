import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Ahmed',
    role: 'Business Executive',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    text: 'The Presidential Suite exceeded every expectation. From the moment we arrived, the concierge treated us like royalty. The rooftop pool at sunset was absolutely magical.',
    rating: 5,
    tag: 'Executive Stay'
  },
  {
    name: 'James Mitchell',
    role: 'Travel Blogger',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    text: "I've stayed in luxury hotels across 30 countries, and Royal Palace ranks in my top three. The attention to detail is remarkable.",
    rating: 5,
    tag: 'Global Explorer'
  },
  {
    name: 'Fatima Khan',
    role: 'Wedding Planner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    text: 'We hosted our entire wedding celebration here. The banquet hall was breathtaking, the food outstanding, and the staff were perfect.',
    rating: 5,
    tag: 'Event Specialist'
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-charcoal py-40 px-6 md:px-12 overflow-hidden relative">
      {/* Huge Background Quote */}
      <h2 className="absolute top-20 left-10 text-[20rem] font-black text-white/[0.02] leading-none select-none pointer-events-none">
        Voices
      </h2>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          {/* Left: Content & Navigation */}
          <div>
            <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">
              Guest Stories
            </span>
            <h2 className="font-heading text-sand text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter mb-10">
              Echoes of <br />
              <span className="text-copper italic font-light">Excellence.</span>
            </h2>
            
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-16 h-16 rounded-full border border-copper/20 flex items-center justify-center text-copper hover:bg-copper hover:text-charcoal transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={next}
                className="w-16 h-16 rounded-full border border-copper/20 flex items-center justify-center text-copper hover:bg-copper hover:text-charcoal transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Right: Overlapping Card Stack */}
          <div className="relative h-[500px] flex items-center justify-center lg:justify-end">
            <AnimatePresence mode="popLayout">
              {testimonials.map((t, i) => {
                if (i !== active) return null;
                
                return (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, x: 100, rotate: 5 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -100, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="absolute w-full max-w-lg bg-sand p-12 md:p-16 rounded-asymmetric shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] group"
                  >
                    {/* Pull Quote Decorative Element */}
                    <Quote className="absolute -top-6 -left-6 w-24 h-24 text-copper/10 group-hover:text-copper/20 transition-colors duration-500" />
                    
                    {/* Verified Badge */}
                    <div className="flex items-center gap-2 mb-8">
                       <CheckCircle2 size={16} className="text-copper" />
                       <span className="text-charcoal/40 uppercase tracking-widest text-[10px] font-bold">Verified Stay — {t.tag}</span>
                    </div>

                    <div className="flex gap-1 mb-8">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} size={24} className="text-copper fill-copper" />
                      ))}
                    </div>

                    <p className="font-heading text-charcoal text-2xl md:text-3xl font-light italic leading-relaxed mb-10">
                      "{t.text}"
                    </p>

                    <div className="flex items-center gap-6 border-t border-charcoal/5 pt-10">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ring-4 ring-copper/10"
                      />
                      <div>
                        <h4 className="text-charcoal font-black text-xl leading-none mb-1">{t.name}</h4>
                        <p className="text-charcoal/40 text-xs uppercase tracking-widest font-bold">{t.role}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            
            {/* Background "Ghost" Card for Depth */}
            <div className="absolute top-10 right-10 w-full max-w-lg h-[400px] bg-copper/5 border border-copper/10 rounded-asymmetric -z-10 translate-x-4 translate-y-4" />
          </div>

        </div>
      </div>
    </section>
  );
}

