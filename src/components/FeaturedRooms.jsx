import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Star, Bed, Bath, ArrowUpRight } from 'lucide-react';
import roomsData from '../data/roomsData';

// Show only featured rooms on homepage
const featuredRooms = roomsData.filter((r) => r.featured).slice(0, 6);

const roomBadges = {
  1: { label: 'Premium Choice', color: 'bg-gold' },
  6: { label: 'Most Popular', color: 'bg-sage' },
  10: { label: 'Best Value', color: 'bg-terracotta' },
  12: { label: 'Heritage Pick', color: 'bg-gold' },
  16: { label: 'Private Oasis', color: 'bg-sage' },
  19: { label: 'The Pinnacle', color: 'bg-gold' }
};

export default function FeaturedRooms() {
  return (
    <section id="rooms" className="sand-section py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">
              Curated Living
            </span>
            <h2 className="font-heading text-charcoal text-5xl md:text-7xl lg:text-8xl font-black leading-[0.8] tracking-tighter">
              Spaces Worth <br />
              <span className="font-light italic text-copper/80">Staying In.</span>
            </h2>
          </div>
          <p className="text-charcoal/50 text-xl max-w-sm leading-relaxed font-light">
            Each room tells a story. Yours begins in a sanctuary designed for those who seek the sublime.
          </p>
        </div>

        {/* Masonry-inspired Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredRooms.map((room, i) => {
            const isLarge = i === 0;
            const badge = roomBadges[room.id];

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={`group relative flex flex-col ${
                  isLarge ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Image Container with Asymmetric Rounding */}
                <div className="relative overflow-hidden rounded-asymmetric aspect-[16/10] md:aspect-auto md:h-[500px]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  />
                  
                  {/* Glass Overlay on Hover */}
                  <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />
                  
                  {/* Badge */}
                  {badge && (
                    <div className={`absolute top-8 left-8 ${badge.color === 'bg-gold' ? 'bg-copper' : badge.color} text-charcoal text-[10px] uppercase tracking-widest font-black px-4 py-2 rounded-full shadow-lg z-20`}>
                      {badge.label}
                    </div>
                  )}

                  {/* Rating */}
                  <div className="absolute top-8 right-8 bg-charcoal/80 backdrop-blur-md text-sand flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold z-20">
                    <Star size={14} className="text-copper fill-copper" />
                    {room.rating}
                  </div>

                  {/* Overlay Text */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 z-10">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="bg-sand text-charcoal px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-black flex items-center gap-2 hover:bg-copper transition-colors duration-300"
                    >
                      Explore Suite <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* Info Section */}
                <div className="mt-8 px-2">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h3 className="font-heading text-charcoal text-3xl md:text-4xl font-black tracking-tight group-hover:text-copper transition-colors duration-300">
                      {room.name}
                    </h3>
                    <div className="text-right">
                      <span className="text-copper font-black text-3xl md:text-4xl block leading-none">
                        PKR {room.price.toLocaleString()}
                      </span>
                      <span className="text-charcoal/30 text-[10px] uppercase font-bold tracking-widest">Starting / Night</span>
                    </div>
                  </div>

                  <p className="text-charcoal/50 text-lg leading-relaxed mb-8 max-w-2xl font-light italic">
                    "{room.id === 1 ? 'Floor-to-ceiling windows. City lights. Silence above the noise.' : room.description}"
                  </p>

                  <div className="flex items-center gap-8 text-charcoal/40 text-xs font-bold uppercase tracking-widest border-t border-charcoal/5 pt-8">
                    <span className="flex items-center gap-2">
                      <Bed size={16} strokeWidth={1.5} /> {room.beds}
                    </span>
                    <span className="flex items-center gap-2">
                      <Bath size={16} strokeWidth={1.5} /> {room.baths}
                    </span>
                    <span className="flex items-center gap-2">
                      <Users size={16} strokeWidth={1.5} /> {room.guests}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Explore Collection CTA */}
        <div className="mt-24 text-center">
          <Link
            to="/rooms"
            className="group relative inline-flex items-center gap-6 text-charcoal"
          >
            <span className="text-xs uppercase tracking-[0.5em] font-black group-hover:text-copper transition-colors duration-300">
              View Entire Collection
            </span>
            <div className="w-16 h-16 rounded-full border border-charcoal/10 flex items-center justify-center group-hover:border-copper transition-all duration-500 group-hover:rotate-45">
              <ArrowUpRight size={20} />
            </div>
            
            <motion.div 
               animate={{ x: [0, 10, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute -right-20 top-1/2 -translate-y-1/2 hidden lg:block"
            >
               <span className="text-[10px] text-copper font-black uppercase tracking-widest">20+ Rooms</span>
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  );
}

