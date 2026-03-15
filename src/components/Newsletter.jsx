import { Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="relative py-40 px-6 md:px-12 newsletter-section overflow-hidden">
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <span className="flex items-center justify-center gap-3 text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-8">
            <Sparkles size={14} /> The Inner Circle
          </span>
          <h2 className="font-heading text-sand text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter mb-12">
            First to know.<br />
            <span className="text-copper italic font-light">First to book.</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
             <div className="flex flex-col gap-1 items-center md:items-start">
                <span className="text-sand font-bold text-lg">Exclusive Rates</span>
                <span className="text-sand/30 text-xs uppercase tracking-widest">Sent monthly</span>
             </div>
             <div className="w-px h-12 bg-copper/20 hidden md:block" />
             <div className="flex flex-col gap-1 items-center md:items-start">
                <span className="text-sand font-bold text-lg">Secret Suites</span>
                <span className="text-sand/30 text-xs uppercase tracking-widest">Limited access</span>
             </div>
             <div className="w-px h-12 bg-copper/20 hidden md:block" />
             <div className="flex flex-col gap-1 items-center md:items-start">
                <span className="text-sand font-bold text-lg">Event Invites</span>
                <span className="text-sand/30 text-xs uppercase tracking-widest">Global previews</span>
             </div>
          </div>
        </motion.div>

        <form 
          onSubmit={handleSubmit} 
          className="relative max-w-2xl mx-auto group"
        >
          <div className={`relative flex flex-col md:flex-row gap-4 p-2 rounded-3xl transition-all duration-500 ${isFocused ? 'bg-charcoal/70 shadow-2xl scale-105' : 'bg-charcoal/50 backdrop-blur-md'}`}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter your email address"
              required
              className="flex-1 h-16 px-8 bg-transparent text-sand placeholder:text-sand/20 focus:outline-none text-lg font-light"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="h-16 px-10 bg-copper text-charcoal font-black uppercase tracking-widest text-xs rounded-2xl flex items-center justify-center gap-3 cursor-pointer overflow-hidden relative group/btn"
            >
              <span className="relative z-10 flex items-center gap-2">
                Join Us
                <Send size={16} />
              </span>
              
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </motion.button>
          </div>
        </form>

        <p className="text-sand/15 text-[10px] uppercase tracking-widest mt-10 font-bold">
           Encrypted. Private. Peerless.
        </p>
      </div>
    </section>
  );
}

