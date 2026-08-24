// DestinationCard — reusable card for displaying a destination.
// Used on the Home page (popular destinations) and the Destinations page.
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { useBooking } from './BookingContext';

export default function DestinationCard({ destination, index = 0 }) {
  const { openBooking } = useBooking();

  return (
    <article
      className="card card-hover group flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image with subtle zoom on hover */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Category badge */}
        <span className="badge absolute left-3 top-3 bg-white/90 text-navy-700 backdrop-blur-sm">
          {destination.category}
        </span>
        {/* Price badge */}
        <span className="badge absolute bottom-3 right-3 bg-navy-800/90 text-white backdrop-blur-sm">
          from ${destination.price}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-center gap-1 text-sm text-navy-400">
          <MapPin size={14} />
          <span>{destination.name}, {destination.country}</span>
        </div>
        <StarRating rating={destination.rating} showValue className="mb-2" />
        <p className="mb-4 text-sm leading-relaxed text-navy-500 line-clamp-2">
          {destination.description}
        </p>

        {/* Actions */}
        <div className="mt-auto flex gap-2">
          <Link
            to="/destinations"
            className="btn flex-1 bg-navy-50 text-navy-700 hover:bg-navy-100 px-4 py-2.5 text-sm"
          >
            Explore
            <ArrowRight size={16} />
          </Link>
          <button
            onClick={() => openBooking({ destination })}
            className="btn bg-accent-500 text-white px-4 py-2.5 text-sm hover:bg-accent-600"
          >
            Book
          </button>
        </div>
      </div>
    </article>
  );
}
