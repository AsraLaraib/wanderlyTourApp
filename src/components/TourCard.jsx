// TourCard — reusable card for displaying a tour package.
// Used on the Home page (featured tours) and the Tours page.
import { Clock, MapPin, Eye } from 'lucide-react';
import StarRating from './StarRating';
import { useBooking } from './BookingContext';

export default function TourCard({ tour, onViewDetails, index = 0 }) {
  const { openBooking } = useBooking();

  return (
    <article
      className="card card-hover group flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="badge absolute left-3 top-3 bg-accent-500 text-white">
          {tour.category}
        </span>
        <span className="badge absolute bottom-3 right-3 bg-white/90 text-navy-700 backdrop-blur-sm">
          <Clock size={14} />
          {tour.duration} {tour.durationUnit}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-center gap-1 text-sm text-navy-400">
          <MapPin size={14} />
          <span>{tour.destination}</span>
        </div>
        <h3 className="mb-1 text-lg font-bold text-navy-800">{tour.title}</h3>
        <StarRating rating={tour.rating} showValue className="mb-3" />
        <p className="mb-4 text-sm leading-relaxed text-navy-500 line-clamp-2">
          {tour.description}
        </p>

        {/* Price + actions */}
        <div className="mt-auto">
          <div className="mb-3 flex items-baseline justify-between border-t border-navy-100 pt-3">
            <span className="text-2xl font-extrabold text-navy-800">${tour.price}</span>
            <span className="text-sm text-navy-400">per person</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onViewDetails?.(tour)}
              className="btn flex-1 bg-navy-50 text-navy-700 hover:bg-navy-100 px-4 py-2.5 text-sm"
            >
              <Eye size={16} />
              Details
            </button>
            <button
              onClick={() => openBooking({ tour })}
              className="btn flex-1 bg-accent-500 text-white px-4 py-2.5 text-sm hover:bg-accent-600"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
