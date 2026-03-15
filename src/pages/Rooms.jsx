import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, Users, Maximize, Filter, BedDouble, Search, SlidersHorizontal, ArrowRight, Sparkles, ArrowUpRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import roomsData from '../data/roomsData';
import { useBooking } from '../context/BookingContext';

const categories = ['All', 'Suite', 'Deluxe', 'Standard', 'Villa', 'Penthouse'];

const DiagonalDivider = ({ color = "fill-white" }) => (
  <div className="relative h-16 md:h-24 w-full overflow-hidden">
    <svg className={`absolute bottom-0 w-full h-full ${color}`} preserveAspectRatio="none" viewBox="0 0 100 100">
      <polygon points="0,100 100,0 100,100" />
    </svg>
  </div>
);

export default function Rooms() {
  const navigate = useNavigate();
  const { setSelectedRoom } = useBooking();
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredRooms = useMemo(() => {
    return activeCategory === 'All' 
      ? roomsData 
      : roomsData.filter(r => r.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen sand-section selection:bg-copper selection:text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-charcoal">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
            alt="The Collection"
            className="w-full h-full object-cover grayscale"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-6 block"
          >
            The Residency
          </motion.span>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-sand text-6xl md:text-9xl font-black leading-[0.8] tracking-tighter"
          >
            The <br />
            <span className="italic font-light text-copper text-[0.8em]">Collection.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sand/40 text-xl mt-12 max-w-xl mx-auto italic font-light"
          >
            A curated portfolio of 21 sanctuaries. Each space is a study in silence, light, and heritage material.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-sand/50 to-transparent" />
      </section>

      {/* ── FILTERING ── */}
      <section className="sticky top-[72px] z-40 bg-sand/80 backdrop-blur-xl border-b border-copper/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
             <div className="flex overflow-x-auto no-scrollbar py-6 gap-8">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`group relative text-[10px] uppercase tracking-[0.3em] font-black transition-colors duration-300 ${
                      activeCategory === cat ? 'text-copper' : 'text-charcoal/40 hover:text-charcoal'
                    }`}
                  >
                    {cat}
                    <span className={`absolute -bottom-2 left-0 h-0.5 bg-copper transition-all duration-500 ${activeCategory === cat ? 'w-full' : 'w-0'}`} />
                  </button>
                ))}
             </div>
             <div className="hidden md:flex items-center gap-2 text-charcoal/20">
                <Filter size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">{filteredRooms.length} Spaces Found</span>
             </div>
          </div>
        </div>
      </section>

      {/* ── MASONRY GRID ── */}
      <section className="py-24 px-6 md:px-12 relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredRooms.map((room, i) => (
                <motion.div
                  key={room.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className={`group relative flex flex-col ${
                    i % 5 === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="relative overflow-hidden rounded-asymmetric">
                    <Link to={`/rooms/${room.slug}`} className="block">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-[500px] object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/0 transition-colors duration-700" />
                    </Link>
                    
                    {/* Badge */}
                    <div className="absolute top-8 left-8 pointer-events-none">
                       <span className="bg-copper text-charcoal px-4 py-2 text-[10px] uppercase font-black tracking-widest rounded-full shadow-2xl">
                          {room.category}
                       </span>
                    </div>

                    {/* Price & Reserve Overlay */}
                    <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-charcoal to-transparent">
                       <div className="flex flex-col gap-4">
                         <div>
                            <span className="text-sand text-3xl font-black">PKR {room.price.toLocaleString()}</span>
                            <span className="text-sand/50 text-xs ml-2 uppercase tracking-widest">/ night</span>
                         </div>
                         <button 
                           onClick={() => {
                             setSelectedRoom(room);
                             navigate('/reservations');
                           }}
                           className="w-full bg-copper text-charcoal py-4 rounded-xl text-[10px] uppercase font-black tracking-widest hover:bg-white transition-colors duration-300 shadow-2xl"
                         >
                           Reserve Room
                         </button>
                       </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                       <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-black tracking-tight group-hover:text-copper transition-colors duration-300">
                        {room.name}
                      </h3>
                      <div className="flex items-center gap-1 text-copper">
                        <Star size={16} fill="currentColor" />
                        <span className="text-xs font-black">{room.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-charcoal/40 text-lg font-light italic leading-relaxed mb-8 line-clamp-2">
                       "{room.description}"
                    </p>

                    <div className="flex items-center gap-10 pt-8 border-t border-charcoal/5">
                       <div className="flex items-center gap-3">
                          <Users size={16} className="text-copper" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-charcoal/40">{room.guests} Guests</span>
                       </div>
                       <div className="flex items-center gap-3">
                          <Maximize size={16} className="text-copper" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-charcoal/40">{room.size} sqft</span>
                       </div>
                       <Link to={`/rooms/${room.slug}`} className="ml-auto text-copper hover:rotate-45 transition-transform duration-500">
                          <ArrowUpRight size={24} />
                       </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-charcoal py-40 px-6 overflow-hidden relative">
         <div className="max-w-[800px] mx-auto text-center relative z-10">
            <h2 className="font-heading text-sand text-5xl md:text-8xl font-black leading-[0.8] tracking-tighter mb-12">
               Still Seeking <br />
               <span className="italic font-light text-copper">Perfection?</span>
            </h2>
            <p className="text-sand/40 text-xl font-light italic mb-16">
               Our curators are available night and day to guide your selection. 
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
               <button className="bg-copper text-charcoal px-12 py-5 rounded-full text-[10px] uppercase font-black tracking-[0.3em] hover:bg-white hover:text-charcoal transition-all duration-500">
                  Call Concierge
               </button>
               <button className="text-sand text-[10px] uppercase font-black tracking-[0.3em] border-b border-sand/20 pb-2 hover:border-copper hover:text-copper transition-all duration-500">
                  Request an Invitation
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}

