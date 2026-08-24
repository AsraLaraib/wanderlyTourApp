// BookingModal — a controlled form inside an accessible modal dialog.
// It reads pre-fill data (tour or destination) from BookingContext so the
// "Book Now" buttons can pre-select the right tour/destination automatically.
import { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, Calendar, Users, Mail, Phone, User, MessageSquare, MapPin } from 'lucide-react';
import { useBooking } from './BookingContext';
import { tours } from '../data/tours';
import { destinations } from '../data/destinations';

export default function BookingModal() {
  const { isOpen, prefill, closeBooking } = useBooking();
  const dialogRef = useRef(null);

  // Controlled form state — every field is a useState variable so React
  // controls the inputs at all times
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: '',
    tour: '',
    date: '',
    travelers: '1',
    requests: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill the destination/tour fields when the modal opens with data
  useEffect(() => {
    if (prefill) {
      if (prefill.destination) {
        setForm((f) => ({ ...f, destination: `${prefill.destination.name}, ${prefill.destination.country}` }));
      }
      if (prefill.tour) {
        setForm((f) => ({ ...f, tour: prefill.tour.title, destination: prefill.tour.destination }));
      }
    }
  }, [prefill]);

  // Close on Escape key + lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => e.key === 'Escape' && closeBooking();
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeBooking]);

  // Move focus into the modal when it opens (accessibility)
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [isOpen]);

  // Reset everything when the modal closes
  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      phone: '',
      destination: '',
      tour: '',
      date: '',
      travelers: '1',
      requests: '',
    });
    closeBooking();
  };

  // Simple helper to update a single field by name
  const updateField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    // Clear the error for this field as the user types
    setErrors((e) => ({ ...e, [name]: '' }));
  };

  // Validate required fields before "submitting"
  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) errs.phone = 'Please enter your phone number.';
    if (!form.destination.trim()) errs.destination = 'Please select a destination.';
    if (!form.date) errs.date = 'Please choose a travel date.';
    if (!form.travelers || Number(form.travelers) < 1) errs.travelers = 'At least 1 traveler.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // In a real app we would POST to a backend here. For this demo we
      // simply show a confirmation screen.
      setSubmitted(true);
    }
  };

  // Build the list of tour titles for the tour dropdown
  const tourOptions = tours.map((t) => t.title);
  const destinationOptions = destinations.map((d) => `${d.name}, ${d.country}`);

  if (!isOpen) return null;

  return (
    // Fixed overlay covers the whole screen; clicking the backdrop closes
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Booking form"
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl animate-scale-in md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy-800">
              {submitted ? 'Booking Confirmed!' : 'Book Your Adventure'}
            </h2>
            <p className="text-sm text-navy-400">
              {submitted ? 'We look forward to traveling with you.' : 'Fill in the details below and we will handle the rest.'}
            </p>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close booking form"
            className="rounded-full p-2 text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700"
          >
            <X size={22} />
          </button>
        </div>

        {/* Confirmation screen after successful submit */}
        {submitted ? (
          <div className="flex flex-col items-center py-8 text-center">
            <CheckCircle2 size={72} className="mb-4 text-green-500" />
            <h3 className="mb-2 text-xl font-bold text-navy-800">Thank you, {form.fullName.split(' ')[0]}!</h3>
            <p className="mb-6 max-w-md text-navy-500">
              Your booking request for <strong>{form.destination}</strong>
              {form.tour && <> · <strong>{form.tour}</strong></>} on{' '}
              <strong>{form.date}</strong> for <strong>{form.travelers}</strong> traveler(s) has been received.
              Our team will contact you at <strong>{form.email}</strong> shortly.
            </p>
            <button onClick={handleClose} className="btn-primary">
              Done
            </button>
          </div>
        ) : (
          /* The actual booking form */
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Full name */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-name" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <User size={14} /> Full Name *
              </label>
              <input
                id="bk-name"
                type="text"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="input-field"
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && <p className="text-sm text-red-500">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-email" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <Mail size={14} /> Email *
              </label>
              <input
                id="bk-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="input-field"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-phone" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <Phone size={14} /> Phone *
              </label>
              <input
                id="bk-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="input-field"
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
            </div>

            {/* Destination */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-dest" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <MapPin size={14} /> Destination *
              </label>
              <input
                id="bk-dest"
                type="text"
                list="dest-list"
                value={form.destination}
                onChange={(e) => updateField('destination', e.target.value)}
                className="input-field"
                aria-invalid={!!errors.destination}
              />
              <datalist id="dest-list">
                {destinationOptions.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
              {errors.destination && <p className="text-sm text-red-500">{errors.destination}</p>}
            </div>

            {/* Tour (optional) */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-tour" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                Selected Tour
              </label>
              <input
                id="bk-tour"
                type="text"
                list="tour-list"
                value={form.tour}
                onChange={(e) => updateField('tour', e.target.value)}
                className="input-field"
              />
              <datalist id="tour-list">
                {tourOptions.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </div>

            {/* Travel date */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-date" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <Calendar size={14} /> Travel Date *
              </label>
              <input
                id="bk-date"
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                className="input-field"
                aria-invalid={!!errors.date}
              />
              {errors.date && <p className="text-sm text-red-500">{errors.date}</p>}
            </div>

            {/* Travelers */}
            <div className="flex flex-col gap-1">
              <label htmlFor="bk-trav" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <Users size={14} /> Travelers *
              </label>
              <select
                id="bk-trav"
                value={form.travelers}
                onChange={(e) => updateField('travelers', e.target.value)}
                className="input-field"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                ))}
                <option value="7">7+ People</option>
              </select>
              {errors.travelers && <p className="text-sm text-red-500">{errors.travelers}</p>}
            </div>

            {/* Special requests — full width */}
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label htmlFor="bk-req" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                <MessageSquare size={14} /> Special Requests
              </label>
              <textarea
                id="bk-req"
                rows={3}
                value={form.requests}
                onChange={(e) => updateField('requests', e.target.value)}
                className="input-field resize-none"
                placeholder="Dietary needs, accessibility, room preferences..."
              />
            </div>

            {/* Submit */}
            <div className="sm:col-span-2">
              <button type="submit" className="btn-primary !w-full">
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
