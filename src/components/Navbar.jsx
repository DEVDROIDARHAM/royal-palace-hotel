import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Collection', href: '/rooms' },
  { label: 'The Experience', href: '/experience' },
  { label: 'Heritage', href: '/heritage' },
  { label: 'Stories', href: '/stories' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showSolid = !isHome || scrolled;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        showSolid
          ? 'bg-charcoal/95 backdrop-blur-xl shadow-2xl py-4'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2">
          <span className="font-heading text-sand text-2xl md:text-3xl font-black tracking-tighter">
            Royal Palace<span className="text-copper group-hover:translate-x-1 inline-block transition-transform duration-500">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.href.startsWith('/') && !link.href.includes('#') ? (
                <Link
                  to={link.href}
                  className="group relative text-sand/80 hover:text-copper text-[10px] uppercase tracking-[0.4em] font-black transition-colors duration-500"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 w-full h-px bg-copper scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="group relative text-sand/80 hover:text-copper text-[10px] uppercase tracking-[0.4em] font-black transition-colors duration-500"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 w-full h-px bg-copper scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </a>
              )}
            </div>
          ))}
          
          <Link
            to="/reservations"
            className="group flex items-center gap-4 bg-copper text-charcoal px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-black hover:bg-white transition-all duration-500 shadow-lg shadow-copper/20"
          >
            Reservations <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-500" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-copper p-2 hover:bg-white/5 rounded-full transition-colors"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed inset-0 top-0 left-0 w-full bg-charcoal z-40 flex flex-col items-center justify-center gap-12"
          >
            <button 
              onClick={() => setMobileOpen(false)}
              className="absolute top-8 right-8 text-copper"
            >
              <X size={40} />
            </button>

            {navLinks.map((link) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                 <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sand text-4xl font-black uppercase tracking-tighter italic hover:text-copper transition-colors"
                >
                  {link.label}
                </a>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="/reservations"
                onClick={() => setMobileOpen(false)}
                className="bg-copper text-charcoal px-12 py-5 rounded-full text-sm uppercase tracking-[0.4em] font-black shadow-2xl"
              >
                Book Now
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

