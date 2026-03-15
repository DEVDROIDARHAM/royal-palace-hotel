import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Maximize, BedDouble, Bath,
  Star, Share2, Heart
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import roomsData from '../data/roomsData';
import { useBooking } from '../context/BookingContext';

export default function RoomDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setSelectedRoom } = useBooking();
  const room = roomsData.find((r) => r.slug === slug);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!room) {
    return (
      <div className="min-h-screen bg-offwhite flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-24 text-center">
          <div>
            <h1 className="font-heading text-charcoal text-5xl font-black mb-4">Space Lost.</h1>
            <p className="text-charcoal/40 mb-8 font-light italic">The residency you seek has vanished into the architecture.</p>
            <Link to="/rooms" className="text-terracotta uppercase tracking-[0.4em] text-[10px] font-black border-b border-terracotta/20 pb-2">Back to Collection</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }



  return (
    <div className="min-h-screen sand-section selection:bg-copper selection:text-white">
      <Navbar />

      {/* ── GALLERY FULLSCREEN ── */}
      <section className="relative h-screen bg-charcoal overflow-hidden">
         <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <img
                src={room.images[activeImage]}
                alt={room.name}
                className="w-full h-full object-cover grayscale brightness-50"
              />
            </motion.div>
         </AnimatePresence>
         
         {/* Overlays */}
         <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal to-transparent" />
         
         {/* Room Header Overlay */}
         <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-24 pb-32">
            <div className="max-w-[1400px] mx-auto w-full">
               <motion.div 
                 initial={{ y: 30, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 className="flex items-center gap-4 mb-8"
               >
                  <span className="bg-copper text-charcoal px-4 py-2 text-[10px] uppercase font-black tracking-widest rounded-full">
                    {room.category}
                  </span>
                  <div className="flex items-center gap-1 text-copper">
                    <Star size={16} fill="currentColor" />
                    <span className="text-xs font-black">{room.rating}</span>
                  </div>
               </motion.div>
               <motion.h1 
                 initial={{ y: 40, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.1 }}
                 className="font-heading text-sand text-6xl md:text-9xl font-black leading-[0.8] tracking-tighter"
               >
                 {room.name.split(' ')[0]} <br />
                 <span className="italic font-light text-copper">{room.name.split(' ').slice(1).join(' ')}</span>
               </motion.h1>
            </div>
         </div>

         {/* Thumbnails Navigation */}
         <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-20">
            {room.images.map((img, i) => (
               <button
                 key={i}
                 onClick={() => setActiveImage(i)}
                 className={`w-20 h-20 rounded-full overflow-hidden border-2 transition-all duration-500 scale-75 hover:scale-100 ${
                   activeImage === i ? 'border-copper scale-100' : 'border-white/20'
                 }`}
               >
                  <img src={img} className="w-full h-full object-cover" />
               </button>
            ))}
         </div>

         {/* Scroll Indicator */}
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sand/40 flex flex-col items-center gap-4 animate-bounce">
            <span className="text-[10px] uppercase tracking-[0.5em] font-black">Details</span>
            <div className="w-px h-12 bg-sand/20" />
         </div>
      </section>

      {/* ── CONTENT BODY ── */}
      <section className="py-32 px-6 md:px-12 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            
            {/* Left: Lore & Specs */}
            <div className="lg:col-span-7">
               <div className="flex items-center gap-12 mb-16 text-charcoal/20">
                  <span className="text-5xl font-black">{room.id < 10 ? `0${room.id}` : room.id}.</span>
                  <div className="h-px flex-1 bg-charcoal/5" />
               </div>

               <h2 className="font-heading text-charcoal text-4xl md:text-6xl font-black tracking-tight mb-12 leading-tight">
                  The Story of <br />
                  <span className="text-copper italic font-light">Your Sanctuary.</span>
               </h2>

               <p className="text-charcoal/60 text-2xl font-light italic leading-relaxed mb-16 max-w-2xl">
                  {room.longDescription}
               </p>

               {/* Specs Bento */}
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
                  {[
                    { icon: BedDouble, label: `${room.beds} Beds`, val: 'Sleep' },
                    { icon: Bath, label: `${room.baths} Baths`, val: 'Ritual' },
                    { icon: Users, label: `${room.guests} Guests`, val: 'Union' },
                    { icon: Maximize, label: `${room.size} sqft`, val: 'Volume' }
                  ].map((spec, i) => (
                    <div key={i} className="bg-sand p-8 rounded-asymmetric group hover:bg-copper transition-colors duration-500 shadow-sm border border-charcoal/5">
                       <spec.icon size={24} className="text-copper group-hover:text-charcoal mb-6 transition-colors" />
                       <div className="text-[10px] uppercase tracking-widest font-black text-charcoal/40 group-hover:text-charcoal/60 mb-2">{spec.val}</div>
                       <div className="text-charcoal group-hover:text-charcoal font-black text-sm uppercase tracking-wider">{spec.label}</div>
                    </div>
                  ))}
               </div>

               {/* Amenities List */}
               <div className="pt-20 border-t border-charcoal/5">
                  <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-charcoal/20 mb-12 text-center md:text-left">The Provisions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-12">
                     {room.amenities.map((a, i) => (
                        <div key={i} className="flex items-center gap-4 group">
                           <div className="w-2 h-2 rounded-full border border-copper group-hover:bg-copper transition-colors" />
                           <span className="text-xs uppercase tracking-widest font-black text-charcoal/60 group-hover:text-copper transition-colors">{a}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Right: Booking Card (Sticky) */}
            <div className="lg:col-span-5 lg:sticky lg:top-40">
               <div className="bg-charcoal rounded-asymmetric p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-copper opacity-5 blur-3xl pointer-events-none" />
                  
                  <span className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-8 block opacity-40">Reservations</span>
                  
                  <div className="mb-12">
                     <span className="text-sand text-6xl font-black">PKR {room.price.toLocaleString()}</span>
                     <span className="text-copper text-sm uppercase tracking-widest block mt-4 font-black">Per Night</span>
                  </div>

                  <p className="text-sand/30 text-sm font-light italic mb-12">
                     "Each room tells a story. Yours begins in a sanctuary."
                  </p>

                  <div className="space-y-4">
                     <button 
                       onClick={() => {
                         setSelectedRoom(room);
                         navigate('/reservations');
                       }}
                       className="w-full bg-copper text-charcoal py-6 rounded-2xl text-[10px] uppercase font-black tracking-[0.3em] hover:bg-white hover:text-charcoal transition-all duration-500 shadow-xl"
                     >
                       Reserve Sanctuary
                     </button>
                     
                     <div className="flex gap-4">
                        <button className="flex-1 py-4 border border-white/5 rounded-full text-sand/40 hover:text-sand transition-colors flex items-center justify-center gap-2">
                           <Share2 size={14} /> <span className="text-[10px] uppercase font-black tracking-widest">Share</span>
                        </button>
                        <button className="flex-1 py-4 border border-white/5 rounded-full text-sand/40 hover:text-copper hover:border-copper transition-all flex items-center justify-center gap-2">
                           <Heart size={14} /> <span className="text-[10px] uppercase font-black tracking-widest">Wishlist</span>
                        </button>
                     </div>
                  </div>

                  <div className="mt-12 text-center">
                     <span className="text-sand/20 text-[10px] uppercase tracking-widest font-black">Verified Heritage Stay</span>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── NEXT SANCTUARY ── */}
      <section className="py-40 bg-charcoal relative overflow-hidden group">
         <div className="absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40">
            <img 
               src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&q=80" 
               className="w-full h-full object-cover grayscale transition-transform duration-[3s] group-hover:scale-110" 
               alt="Next" 
            />
         </div>
         <div className="relative z-10 max-w-[1400px] mx-auto px-6 text-center">
            <span className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-12 block">Continuing the Journey</span>
            <Link to="/rooms" className="font-heading text-sand text-5xl md:text-8xl font-black leading-[0.8] tracking-tighter hover:text-copper transition-colors duration-500">
               Explore the <br />
               <span className="italic font-light text-copper">Full Collection.</span>
            </Link>
         </div>
      </section>

      <Footer />
    </div>
  );
}
