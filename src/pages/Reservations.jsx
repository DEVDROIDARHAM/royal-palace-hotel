import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, User, Mail, Phone, MapPin, 
  CreditCard, Lock, CheckCircle, ArrowRight,
  Wifi, Coffee, Tv, Users, Loader2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBooking } from '../context/BookingContext';

export default function Reservations() {
  const navigate = useNavigate();
  const { selectedRoom, dates, calculateNights, calculateTotal, setGuestDetails, lastBookingId, setLastBookingId } = useBooking();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState('');

  const { register, handleSubmit, formState: { errors, isValid }, watch } = useForm({
    mode: 'onBlur',
    defaultValues: {
      country: 'Pakistan'
    }
  });

  const userName = watch('name');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!selectedRoom) {
      navigate('/rooms');
    }
  }, [selectedRoom, navigate]);

  if (!selectedRoom) return null;

  const nights = calculateNights() || 1;
  const pricing = calculateTotal(selectedRoom?.price || 0);

  const generateConfirmationNumber = () => {
    return `RP-2025-${Math.floor(1000 + Math.random() * 9000)}`;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const confNum = generateConfirmationNumber();
    const bookingId = Date.now();
    
    const booking = {
      id: bookingId,
      confirmationNumber: confNum,
      room: {
        name: selectedRoom.name,
        price: selectedRoom.price,
        image: selectedRoom.image
      },
      dates: {
        checkIn: dates.checkIn,
        checkOut: dates.checkOut,
        nights
      },
      guest: data,
      pricing,
      status: 'confirmed',
      bookedAt: new Date().toISOString()
    };

    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    existingBookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    
    setConfirmationNumber(confNum);
    setLastBookingId(bookingId);
    setGuestDetails(data);
    setIsSubmitting(false);
    setShowSuccessModal(true);
  };

  return (
    <div className="min-h-screen sand-section selection:bg-charcoal selection:text-sand">
      <Navbar />

      {/* ── HEADER ── */}
      <section className="pt-48 pb-16 px-6 md:px-12 sand-section relative overflow-hidden">
        {/* Diagonal Stripe Pattern Overlay (Subtle) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }} />
        
        <div className="max-w-[1400px] mx-auto text-center relative z-10">
          <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-4 block">Step 1 of 2</span>
          <h1 className="font-heading text-charcoal text-5xl md:text-7xl font-black mb-4">Complete Your Stay.</h1>
          <p className="text-charcoal/70 text-xl font-light italic">Your sanctuary. Almost reserved.</p>
        </div>
      </section>

      <section className="pb-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* ── LEFT COLUMN: ROOM SUMMARY (Sticky) ── */}
            <div className="w-full lg:w-[40%] lg:sticky lg:top-24">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="bg-sand rounded-3xl p-8 border border-charcoal/10 shadow-2xl relative overflow-hidden"
               >
                  <span className="text-copper uppercase tracking-widest text-[10px] font-black mb-6 block">Your Selection</span>
                  
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-8 border border-charcoal/5">
                     <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-full object-cover grayscale brightness-90" />
                  </div>

                  <h2 className="font-heading text-charcoal text-3xl font-black mb-4">{selectedRoom.name}</h2>
                  
                  <div className="flex items-center gap-4 text-charcoal/70 mb-8 pb-8 border-b border-charcoal/5">
                     <Calendar size={18} className="text-copper" />
                     <span className="text-sm font-medium">
                        {dates.checkIn?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} - {dates.checkOut?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} ({nights} nights)
                     </span>
                  </div>

                  <div className="space-y-4 mb-8">
                     <div className="flex justify-between items-end">
                        <span className="text-charcoal/60 text-xs uppercase tracking-widest font-black">Daily Rate</span>
                        <span className="text-copper font-black text-xl">PKR {selectedRoom.price.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between items-end">
                        <span className="text-charcoal/60 text-xs uppercase tracking-widest font-black">Subtotal</span>
                        <span className="text-charcoal font-black text-2xl">PKR {pricing.subtotal.toLocaleString()}</span>
                     </div>
                  </div>

                  <div className="flex items-center gap-6 pt-8 border-t border-charcoal/5">
                     {[
                       { icon: Wifi, label: 'Fiber' },
                       { icon: Coffee, label: 'Kitchen' },
                       { icon: Tv, label: 'Cinema' },
                       { icon: Users, label: `Max ${selectedRoom.guests}` }
                     ].map((item, i) => (
                       <div key={i} className="flex flex-col items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-sand/50 flex items-center justify-center text-copper border border-charcoal/5">
                             <item.icon size={16} />
                          </div>
                          <span className="text-[8px] uppercase font-bold text-charcoal/40">{item.label}</span>
                       </div>
                     ))}
                  </div>

                  <button 
                    onClick={() => navigate('/rooms')}
                    className="mt-8 text-copper text-[10px] uppercase font-black tracking-widest border-b border-copper/20 pb-1 hover:border-copper transition-all"
                  >
                    Change Room
                  </button>
               </motion.div>

               {/* Booking Summary (Sidebar Sticky) */}
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 className="mt-8 bg-sand rounded-2xl p-8 border-2 border-dashed border-copper/30"
               >
                  <h3 className="font-heading text-charcoal text-2xl font-black mb-6">Booking Summary</h3>
                  <div className="space-y-4 text-sm mb-6">
                     <div className="flex justify-between">
                        <span className="text-charcoal/70 italic font-light">Service Fee</span>
                        <span className="text-charcoal font-medium">PKR {pricing.serviceFee.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-charcoal/70 italic font-light">Taxes & Fees</span>
                        <span className="text-charcoal font-medium">PKR {pricing.taxes.toLocaleString()}</span>
                     </div>
                  </div>
                  <div className="border-t-2 border-copper/30 pt-6 flex justify-between items-baseline">
                     <span className="text-charcoal font-black text-lg uppercase tracking-wider">Total</span>
                     <span className="text-copper font-black text-3xl">PKR {pricing.total.toLocaleString()}</span>
                  </div>
                  <p className="mt-6 text-[10px] text-charcoal/40 leading-relaxed italic">
                     * Cancellation policy: Free until 48 hours before check-in.
                  </p>
               </motion.div>
            </div>

            {/* ── RIGHT COLUMN: GUEST DETAILS FORM ── */}
            <div className="w-full lg:w-[60%] bg-sand rounded-3xl p-8 md:p-12 shadow-sm border border-charcoal/5">
               <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-12">
                     <h2 className="font-heading text-charcoal text-4xl font-black mb-4">Guest Details</h2>
                     <p className="text-charcoal/60 font-light italic">We'll need a few details to perfect your stay.</p>
                  </div>

                  <div className="space-y-12">
                     {/* Personal Info */}
                     <div>
                        <span className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-8 block pb-4 border-b border-copper/20">Personal Information</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Full Name</label>
                              <div className="relative">
                                 <input 
                                   {...register('name', { required: true, minLength: 5 })}
                                   placeholder="As it appears on ID"
                                   className={`w-full h-14 px-6 bg-sand/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-copper transition-all ${errors.name ? 'border-red-400' : 'border-charcoal/10'}`}
                                 />
                                 {userName?.length > 5 && <CheckCircle size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" />}
                              </div>
                           </div>
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Email Address</label>
                              <div className="relative">
                                 <input 
                                   {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                                   placeholder="your@email.com"
                                   className={`w-full h-14 px-6 bg-sand/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-copper transition-all ${errors.email ? 'border-red-400' : 'border-charcoal/10'}`}
                                 />
                                 <Mail size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/20" />
                              </div>
                           </div>
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Phone Number</label>
                              <div className="relative">
                                 <input 
                                   {...register('phone', { required: true })}
                                   placeholder="+92 300 1234567"
                                   className={`w-full h-14 px-6 bg-sand/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-copper transition-all ${errors.phone ? 'border-red-400' : 'border-charcoal/10'}`}
                                 />
                                 <Phone size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/20" />
                              </div>
                           </div>
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Country/Region</label>
                              <select 
                                {...register('country')}
                                className="w-full h-14 px-6 bg-sand/50 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-copper appearance-none"
                              >
                                 <option value="Pakistan">Pakistan</option>
                                 <option value="UAE">UAE</option>
                                 <option value="UK">United Kingdom</option>
                                 <option value="USA">USA</option>
                              </select>
                           </div>
                        </div>
                     </div>

                     {/* Special Requests */}
                     <div>
                        <span className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-8 block pb-4 border-b border-copper/20">Special Requests</span>
                        <div className="flex flex-col gap-2">
                           <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Anything we should know?</label>
                           <textarea 
                             {...register('requests')}
                             placeholder="Dietary requirements, accessibility, early arrival..."
                             className="w-full h-32 p-6 bg-sand/50 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-copper resize-none"
                           />
                        </div>
                     </div>

                     {/* Payment Details */}
                     <div>
                        <div className="mb-12">
                           <h2 className="font-heading text-charcoal text-4xl font-black mb-4">Payment Details</h2>
                           <p className="text-charcoal/60 font-light italic">Secure. Encrypted. Effortless.</p>
                        </div>
                        <div className="space-y-8">
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Card Number</label>
                              <div className="relative">
                                 <input 
                                   placeholder="1234 5678 9012 3456"
                                   className="w-full h-14 px-6 bg-sand/50 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-copper"
                                 />
                                 <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                                    <div className="w-8 h-5 bg-charcoal/5 rounded-sm" />
                                    <div className="w-8 h-5 bg-charcoal/5 rounded-sm" />
                                 </div>
                              </div>
                           </div>
                           <div className="grid grid-cols-2 gap-8">
                              <div className="flex flex-col gap-2">
                                 <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Expiry</label>
                                 <input placeholder="MM / YY" className="w-full h-14 px-6 bg-sand/50 border border-charcoal/10 rounded-xl" />
                              </div>
                              <div className="flex flex-col gap-2">
                                 <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">CVV</label>
                                 <input placeholder="123" className="w-full h-14 px-6 bg-sand/50 border border-charcoal/10 rounded-xl" />
                              </div>
                           </div>
                           <div className="flex flex-col gap-2">
                              <label className="text-[10px] uppercase tracking-widest font-black text-charcoal/50">Name on Card</label>
                              <input defaultValue={userName} className="w-full h-14 px-6 bg-sand/50 border border-charcoal/10 rounded-xl" />
                           </div>
                        </div>
                        
                        <div className="mt-8 flex items-center gap-4 p-4 bg-charcoal/5 rounded-xl">
                           <Lock size={16} className="text-copper" />
                           <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Your payment information is encrypted and secure</span>
                        </div>
                     </div>

                     {/* Submit Action */}
                     <div className="pt-12 border-t border-charcoal/5">
                        <button 
                          type="submit"
                          disabled={isSubmitting || !isValid}
                          className="w-full h-20 bg-copper text-charcoal font-black uppercase tracking-[0.4em] text-xs rounded-2xl flex items-center justify-center gap-4 hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 disabled:opacity-30 group"
                        >
                           {isSubmitting ? (
                             <>
                               <Loader2 className="animate-spin" size={20} />
                               Processing Architecture...
                             </>
                           ) : (
                             <>
                               Confirm Reservation
                               <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                             </>
                           )}
                        </button>
                        {!isValid && <p className="text-center mt-4 text-[10px] text-red-500 uppercase tracking-widest font-bold">Please complete all required fields</p>}
                     </div>
                  </div>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUCCESS MODAL ── */}
      <AnimatePresence>
         {showSuccessModal && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-navy/80 backdrop-blur-md"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-white rounded-[3rem] p-12 md:p-20 max-w-2xl w-full text-center shadow-3xl overflow-hidden"
              >
                 <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-white to-gold" />
                 
                 <div className="mb-12 flex justify-center">
                    <div className="w-24 h-24 rounded-full bg-[#f8f6f0] flex items-center justify-center text-gold">
                       <CheckCircle size={48} />
                    </div>
                 </div>

                 <h2 className="font-heading text-navy text-5xl md:text-6xl font-black mb-6 leading-tight">Your sanctuary <br /><span className="italic font-light">awaits.</span></h2>
                 
                 <div className="bg-[#f8f6f0] px-8 py-4 rounded-2xl inline-block mb-12">
                    <span className="text-navy/40 text-[10px] uppercase font-black block mb-2">Confirmation Number</span>
                    <span className="text-navy text-3xl font-mono font-bold tracking-wider">{confirmationNumber}</span>
                 </div>

                 <p className="text-navy/60 text-lg font-light italic mb-12 max-w-sm mx-auto">
                    We've sent a detailed itinerary to your inbox. We are honored to host you, {userName?.split(' ')[0]}.
                 </p>

                 <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button 
                      onClick={() => navigate(`/confirmation/${lastBookingId}`)}
                      className="bg-gold text-navy px-12 py-5 rounded-full text-[10px] uppercase font-black tracking-widest hover:scale-105 transition-transform"
                    >
                       View confirmation
                    </button>
                    <button 
                      onClick={() => navigate('/')}
                      className="border-2 border-navy text-navy px-12 py-5 rounded-full text-[10px] uppercase font-black tracking-widest hover:bg-navy hover:text-white transition-all"
                    >
                       Return Home
                    </button>
                 </div>
              </motion.div>
           </div>
         )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
