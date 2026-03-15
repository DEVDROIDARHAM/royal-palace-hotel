import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FloatingBookButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          className="fixed bottom-10 right-10 z-50"
        >
          <Link
            to="/reservations"
            className="flex items-center gap-3 bg-copper text-charcoal px-8 py-5 rounded-full shadow-[0_20px_40px_rgba(184,115,51,0.3)] font-black uppercase tracking-widest text-[10px] backdrop-blur-md hover:scale-105 transition-transform"
          >
            <Calendar size={18} />
            Book Now
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
