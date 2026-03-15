import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [dates, setDates] = useState({
    checkIn: null,
    checkOut: null
  });
  const [guestDetails, setGuestDetails] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Pakistan',
    requests: ''
  });

  const [lastBookingId, setLastBookingId] = useState(null);

  // Persistence logic for the selection flow
  useEffect(() => {
    try {
      const savedRoom = localStorage.getItem('current_selection_room');
      const savedDates = localStorage.getItem('current_selection_dates');
      
      if (savedRoom) {
        const parsedRoom = JSON.parse(savedRoom);
        if (parsedRoom && typeof parsedRoom === 'object') {
          setSelectedRoom(parsedRoom);
        }
      }
      
      if (savedDates) {
        const parsed = JSON.parse(savedDates);
        if (parsed) {
          setDates({
            checkIn: parsed.checkIn ? new Date(parsed.checkIn) : null,
            checkOut: parsed.checkOut ? new Date(parsed.checkOut) : null
          });
        }
      }
    } catch (error) {
      console.error("Failed to restore booking state:", error);
      // Clear potentially corrupt data
      localStorage.removeItem('current_selection_room');
      localStorage.removeItem('current_selection_dates');
    }
  }, []);

  useEffect(() => {
    if (selectedRoom) localStorage.setItem('current_selection_room', JSON.stringify(selectedRoom));
    if (dates.checkIn || dates.checkOut) {
      localStorage.setItem('current_selection_dates', JSON.stringify({
        checkIn: dates.checkIn?.toISOString(),
        checkOut: dates.checkOut?.toISOString()
      }));
    }
  }, [selectedRoom, dates]);

  const calculateNights = () => {
    if (!dates.checkIn || !dates.checkOut) return 0;
    const diffTime = Math.abs(dates.checkOut - dates.checkIn);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = (roomPrice) => {
    const nights = calculateNights();
    const subtotal = roomPrice * nights;
    const serviceFee = subtotal * 0.04;
    const taxes = subtotal * 0.06;
    return {
      subtotal,
      serviceFee,
      taxes,
      total: subtotal + serviceFee + taxes
    };
  };

  const clearBooking = () => {
    setSelectedRoom(null);
    setDates({ checkIn: null, checkOut: null });
    setGuestDetails({ name: '', email: '', phone: '', country: 'Pakistan', requests: '' });
    localStorage.removeItem('current_selection_room');
    localStorage.removeItem('current_selection_dates');
  };

  const value = {
    selectedRoom,
    setSelectedRoom,
    dates,
    setDates,
    guestDetails,
    setGuestDetails,
    calculateNights,
    calculateTotal,
    clearBooking,
    lastBookingId,
    setLastBookingId
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
