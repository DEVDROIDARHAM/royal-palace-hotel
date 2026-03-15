import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, User, Mail, Phone, 
  Download, Share2, MapPin, Clock, 
  ConciergeBell, CheckCircle, Luggage, 
  LogOut, ArrowRight, Printer
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Confirmation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const currentBooking = id 
      ? existingBookings.find(b => b.id.toString() === id)
      : existingBookings[existingBookings.length - 1];

    if (!currentBooking) {
      navigate('/');
    } else {
      setBooking(currentBooking);
    }
  }, [id, navigate]);

  if (!booking) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen sand-section selection:bg-charcoal selection:text-sand">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-32 bg-charcoal overflow-hidden">
        {/* Diagonal Stripe Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '15px 15px' }} />
        
        <div className="max-w-[1400px] mx-auto px-6 text-center relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-8 block"
          >
            Reservation Confirmed
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-heading text-sand text-6xl md:text-9xl font-black leading-[0.8] tracking-tighter mb-12"
          >
            Your sanctuary <br />
            <span className="italic font-light text-copper">awaits.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sand/60 text-xl md:text-2xl font-light italic mb-16"
          >
            We are honored to host you, {booking.guest.name.split(' ')[0]}.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-sand/10 backdrop-blur-md px-10 py-6 rounded-3xl inline-flex flex-col items-center border border-sand/5"
          >
             <span className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-2 opacity-60">Confirmation Number</span>
             <span className="text-sand text-3xl md:text-4xl font-mono font-bold tracking-widest">{booking.confirmationNumber}</span>
          </motion.div>
        </div>
      </section>

      {/* ── DETAILS CARD ── */}
      <section className="relative px-6 md:px-12 -mt-16 z-20">
         <div className="max-w-5xl mx-auto bg-sand rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-2 border-charcoal/5 p-12 md:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
               
               {/* Reservation Details */}
               <div>
                  <span className="text-copper uppercase tracking-widest text-[10px] font-black mb-12 block border-b border-charcoal/5 pb-4">Your Reservation</span>
                  
                  <div className="flex items-start gap-8 mb-12">
                     <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-xl shrink-0 border border-charcoal/5">
                        <img src={booking.room.image} className="w-full h-full object-cover grayscale brightness-90" alt={booking.room.name} />
                     </div>
                     <div>
                        <h3 className="font-heading text-charcoal text-3xl font-black mb-2">{booking.room.name}</h3>
                        <p className="text-charcoal/40 text-[10px] uppercase font-black tracking-widest ">Confirmed Residence</p>
                     </div>
                  </div>

                  <div className="space-y-8">
                     <div className="flex gap-6 items-start">
                        <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-copper shrink-0 shadow-inner border border-charcoal/5">
                           <Calendar size={18} />
                        </div>
                        <div>
                           <div className="text-[10px] uppercase tracking-widest font-black text-charcoal/30 mb-1">Check-in</div>
                           <div className="text-charcoal font-black text-sm">{formatDate(booking.dates.checkIn)}</div>
                           <div className="text-charcoal/40 text-[10px] mt-1 font-bold italic">After 3:00 PM</div>
                        </div>
                     </div>
                     <div className="flex gap-6 items-start">
                        <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-copper shrink-0 shadow-inner border border-charcoal/5">
                           <LogOut size={18} />
                        </div>
                        <div>
                           <div className="text-[10px] uppercase tracking-widest font-black text-charcoal/30 mb-1">Check-out</div>
                           <div className="text-charcoal font-black text-sm">{formatDate(booking.dates.checkOut)}</div>
                           <div className="text-charcoal/40 text-[10px] mt-1 font-bold italic">Before 11:00 AM</div>
                        </div>
                     </div>
                     <div className="flex gap-6 items-start">
                        <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-copper shrink-0 shadow-inner border border-charcoal/5">
                           <User size={18} />
                        </div>
                        <div>
                           <div className="text-[10px] uppercase tracking-widest font-black text-charcoal/30 mb-1">Registrar</div>
                           <div className="text-charcoal font-black text-sm">{booking.guest.name}</div>
                           <div className="text-charcoal/40 text-[10px] mt-1 font-bold italic">{booking.guest.email}</div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Price & Actions */}
               <div className="bg-charcoal/5 rounded-[2.5rem] p-10 flex flex-col justify-between border border-charcoal/5">
                  <div>
                    <span className="text-charcoal/30 uppercase tracking-widest text-[10px] font-black mb-8 block">Account Summary</span>
                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between items-baseline text-sm">
                         <span className="text-charcoal/60 italic">Residence Rate</span>
                         <span className="text-charcoal font-bold tracking-tight">PKR {booking.pricing.subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-baseline text-sm">
                         <span className="text-charcoal/60 italic">Provisions & Fees</span>
                         <span className="text-charcoal font-bold tracking-tight">PKR {(booking.pricing.serviceFee + booking.pricing.taxes).toLocaleString()}</span>
                      </div>
                      <div className="pt-6 border-t border-charcoal/10 flex justify-between items-baseline">
                         <span className="text-charcoal font-black uppercase text-xs tracking-widest">Total Settled</span>
                         <span className="text-copper font-black text-3xl">PKR {booking.pricing.total.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-green-700 mb-12">
                       <CheckCircle size={14} />
                       <span className="text-[10px] uppercase font-black tracking-widest">Payment Strategy Validated</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <button 
                       onClick={() => window.print()}
                       className="w-full h-16 bg-copper text-charcoal rounded-2xl flex items-center justify-center gap-4 text-[10px] uppercase font-black tracking-widest hover:scale-105 transition-transform shadow-lg"
                     >
                        <Printer size={16} /> Print Itinerary
                     </button>
                     <div className="flex gap-4">
                        <button className="flex-1 h-14 border border-charcoal/10 rounded-xl text-charcoal/60 hover:text-charcoal transition-colors flex items-center justify-center gap-3 text-[8px] uppercase font-black tracking-widest">
                           <Download size={14} /> Download PDF
                        </button>
                        <button className="flex-1 h-14 border border-charcoal/10 rounded-xl text-charcoal/60 hover:text-charcoal transition-colors flex items-center justify-center gap-3 text-[8px] uppercase font-black tracking-widest">
                           <Calendar size={14} /> Add to iCal
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ── INFO GRID ── */}
      <section className="py-40 sand-section px-6 md:px-12">
         <div className="max-w-[1400px] mx-auto text-center mb-20">
            <h2 className="font-heading text-charcoal text-4xl md:text-6xl font-black mb-4">What to Expect.</h2>
            <div className="w-24 h-px bg-copper mx-auto" />
         </div>

         <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Luggage, title: 'Before You Arrive', color: 'bg-copper/10', desc: "We'll send you a pre-arrival email with detailed directions and parking information 48 hours before check-in." },
              { icon: Clock, title: 'Check-in: 3:00 PM', color: 'bg-copper/20', desc: "Early arrival? Arrive before 3 PM and enjoy our panoramic lounge while your sanctuary is prepared." },
              { icon: ConciergeBell, title: 'Concierge: 24/7', color: 'bg-copper/10', desc: "Dining, spa, or simply extra silk pillows—our curators are always available to refine your stay." },
              { icon: CheckCircle, title: "Don't Forget", color: 'bg-copper/20', desc: "Valid ID, your confirmation number, and yourself. Everything else—from bespoke robes to curated sounds—is provided." },
              { icon: LogOut, title: 'Check-out: 11:00 AM', color: 'bg-copper/10', desc: "Late check-out available until 2 PM (subject to availability). Simply ask your curator on arrival." },
              { icon: Phone, title: 'Questions?', color: 'bg-copper/20', desc: "Call us at +92 313 123 4567 or email at concierge@royalpalace.pk anytime, from anywhere." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-sand p-10 rounded-[2.5rem] border border-charcoal/5 shadow-sm group"
              >
                 <div className={`w-14 h-14 ${item.color} rounded-full flex items-center justify-center text-copper mb-8 group-hover:scale-110 transition-transform`}>
                    <item.icon size={24} />
                 </div>
                 <h3 className="font-heading text-charcoal text-2xl font-black mb-4">{item.title}</h3>
                 <p className="text-charcoal/50 text-sm font-light italic leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
         </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 bg-charcoal text-center px-6">
         <motion.h2 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="font-heading text-sand text-5xl md:text-8xl font-black italic tracking-tighter mb-8"
         >
            Until we meet.
         </motion.h2>
         <p className="text-copper uppercase tracking-[0.5em] text-[10px] font-black mb-12">We're counting the days.</p>
         <Link 
           to="/"
           className="inline-block bg-sand text-charcoal px-12 py-5 rounded-full text-[10px] uppercase font-black tracking-widest hover:bg-copper hover:text-charcoal transition-all duration-500 shadow-2xl"
         >
            Return Home
         </Link>
      </section>

      <Footer />
    </div>
  );
}
