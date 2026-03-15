import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BookingWidget from '../components/BookingWidget';
import Features from '../components/Features';
import FeaturedRooms from '../components/FeaturedRooms';
import Stats from '../components/Stats';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import SpecialOffers from '../components/SpecialOffers';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import FloatingBookButton from '../components/FloatingBookButton';

const DiagonalDivider = ({ color = "fill-sand", reverse = false }) => (
  <div className={`relative h-16 md:h-24 w-full overflow-hidden ${reverse ? '-scale-x-100' : ''}`}>
    <svg className={`absolute bottom-0 w-full h-full ${color}`} preserveAspectRatio="none" viewBox="0 0 100 100">
      <polygon points="0,100 100,0 100,100" />
    </svg>
  </div>
);

const DiagonalDividerTop = ({ color = "fill-sand" }) => (
  <div className="relative h-16 md:h-24 w-full overflow-hidden">
    <svg className={`absolute top-0 w-full h-full ${color}`} preserveAspectRatio="none" viewBox="0 0 100 100">
      <polygon points="0,0 100,0 0,100" />
    </svg>
  </div>
);

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen sand-section selection:bg-charcoal selection:text-sand overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-copper z-[100] origin-left" style={{ scaleX }} />

      <Navbar />
      
      <main>
        <Hero />
        
        <div className="relative">
          <BookingWidget />
          <DiagonalDivider color="fill-sand" />
        </div>

        <Features />
        
        <div className="bg-sand sand-section">
           <DiagonalDividerTop color="fill-sand" />
           <FeaturedRooms />
           <DiagonalDivider color="fill-charcoal" />
        </div>

        <Stats />
        
        <div className="bg-charcoal relative z-10">
           <Testimonials />
           <div className="absolute bottom-0 left-0 w-full h-32 bg-charcoal skew-y-2 translate-y-16" />
        </div>

        <div className="pt-24 sand-section relative">
           <Gallery />
           <SpecialOffers />
           <DiagonalDivider color="fill-charcoal" />
        </div>

        <Newsletter />
        <Footer />
      </main>

      <FloatingBookButton />
    </div>
  );
}

