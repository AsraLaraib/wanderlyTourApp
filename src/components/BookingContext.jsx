// BookingContext provides a single shared booking modal across the whole app.
// Any component (TourCard, DestinationCard, hero buttons) can call openBooking()
// to pop up the modal pre-filled with the selected tour or destination.
import { createContext, useContext, useState, useCallback } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);

  // Open the modal and optionally pass tour/destination data to pre-fill the form
  const openBooking = useCallback((data = null) => {
    setPrefill(data);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
    setPrefill(null);
  }, []);

  return (
    <BookingContext.Provider value={{ isOpen, prefill, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

// Custom hook so components can access the booking functions without
// repeating useContext everywhere
export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider');
  return ctx;
}
