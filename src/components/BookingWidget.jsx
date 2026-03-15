import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar, User, ArrowRight, CheckCircle } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function BookingWidget() {
  const navigate = useNavigate();
  const { dates, setDates } = useBooking();
  const [checkIn, setInternalCheckIn] = useState(dates.checkIn);
  const [checkOut, setInternalCheckOut] = useState(dates.checkOut);
  const [guests, setGuests] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  // Validation States for real-time feedback
  const isValid = {
    checkIn: checkIn !== null,
    checkOut: checkOut !== null,
    guests: guests > 0
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (checkIn && checkOut) {
      setDates({ checkIn, checkOut });
      navigate('/rooms');
    }
  };

  return (
    <section id="booking" className="relative z-30 -mt-32 md:-mt-48 px-4 md:px-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-6xl mx-auto"
      >
        <form
          onSubmit={handleSearch}
          className="relative bg-charcoal/60 backdrop-blur-2xl border border-sand/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden group"
        >
          {/* Subtle internal glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-copper/5 blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-end relative z-10">
            {/* Check-in */}
            <div className="flex flex-col gap-3 group/field">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-[0.2em] text-copper font-bold">
                  Entrance
                </label>
                <AnimatePresence>
                  {isValid.checkIn && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <CheckCircle size={14} className="text-green-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-sand/30 group-hover/field:text-copper transition-colors duration-300" size={18} />
                <DatePicker
                  selected={checkIn}
                  onChange={setInternalCheckIn}
                  selectsStart
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={new Date()}
                  placeholderText="Arrival Date"
                  className="w-full h-16 pl-12 pr-4 bg-charcoal/40 border border-white/10 rounded-2xl focus:outline-none focus:border-copper/50 text-sand placeholder:text-sand/20 transition-all duration-300 hover:bg-charcoal/60"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex flex-col gap-3 group/field">
               <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-[0.2em] text-copper font-bold">
                  Departure
                </label>
                <AnimatePresence>
                  {isValid.checkOut && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <CheckCircle size={14} className="text-green-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-sand/30 group-hover/field:text-copper transition-colors duration-300" size={18} />
                <DatePicker
                  selected={checkOut}
                  onChange={setInternalCheckOut}
                  selectsEnd
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={checkIn || new Date()}
                  placeholderText="Departure Date"
                  className="w-full h-16 pl-12 pr-4 bg-charcoal/40 border border-white/10 rounded-2xl focus:outline-none focus:border-copper/50 text-sand placeholder:text-sand/20 transition-all duration-300 hover:bg-charcoal/60"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-3 group/field">
               <label className="text-[10px] uppercase tracking-[0.2em] text-copper font-bold">
                Companions
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-sand/30 group-hover/field:text-copper transition-colors duration-300" size={18} />
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full h-16 pl-12 pr-4 bg-charcoal/40 border border-white/10 rounded-2xl focus:outline-none focus:border-copper/50 text-sand appearance-none cursor-pointer transition-all duration-300 hover:bg-charcoal/60"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n} className="bg-charcoal text-sand">
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="h-16 bg-copper text-charcoal font-black uppercase tracking-[0.2em] text-xs transition-all duration-500 rounded-2xl flex items-center justify-center gap-3 cursor-pointer group/btn overflow-hidden relative"
            >
              <span className="relative z-10 flex items-center gap-2">
                Discover Availability
                <motion.span
                   animate={{ x: isHovered ? 5 : 0 }}
                   transition={{ type: "spring", stiffness: 300 }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </span>
              
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </motion.button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}

