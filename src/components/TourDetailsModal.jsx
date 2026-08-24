// TourDetailsModal — shows full details for a tour when "View Details" is clicked.
// Receives the tour object and an onClose callback as props.
import { useEffect, useRef } from 'react';
import { X, Clock, MapPin, Check, Star } from 'lucide-react';
import { useBooking } from './BookingContext';

export default function TourDetailsModal({ tour, onClose }) {
  const { openBooking } = useBooking();
  const dialogRef = useRef(null);

  // Close on Escape + lock scroll while open
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  if (!tour) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${tour.title} details`}
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="relative h-64 overflow-hidden rounded-t-3xl">
          <img src={tour.image} alt={tour.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-navy-700 transition-colors hover:bg-white"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span className="badge mb-2 bg-accent-500 text-white">{tour.category}</span>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl">{tour.title}</h2>
            <div className="mt-1 flex items-center gap-3 text-sm text-navy-100">
              <span className="flex items-center gap-1"><MapPin size={14} /> {tour.destination}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {tour.duration} {tour.durationUnit}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="fill-accent-400 text-accent-400" size={18} />
              <span className="font-bold text-navy-800">{tour.rating}</span>
              <span className="text-sm text-navy-400">/ 5.0</span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-navy-800">${tour.price}</span>
              <span className="text-sm text-navy-400"> / person</span>
            </div>
          </div>

          <p className="mb-6 leading-relaxed text-navy-600">{tour.description}</p>

          {/* Highlights */}
          <h3 className="mb-3 text-lg font-bold text-navy-800">Tour Highlights</h3>
          <ul className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {tour.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-navy-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Check size={12} />
                </span>
                {h}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => { onClose(); openBooking({ tour }); }}
              className="btn-primary flex-1"
            >
              Book This Tour
            </button>
            <button onClick={onClose} className="btn-outline flex-1">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
