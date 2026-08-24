// ReviewCard — displays a single customer testimonial.
import { Quote } from 'lucide-react';
import StarRating from './StarRating';

export default function ReviewCard({ review, index = 0 }) {
  return (
    <article
      className="card card-hover flex flex-col p-6 animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Quote className="mb-4 text-accent-300" size={36} />

      <StarRating rating={review.rating} className="mb-3" />

      <p className="mb-6 flex-1 text-sm leading-relaxed text-navy-600">
        "{review.review}"
      </p>

      <div className="flex items-center gap-3 border-t border-navy-100 pt-4">
        <img
          src={review.image}
          alt={review.name}
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover ring-2 ring-sky-100"
        />
        <div>
          <p className="font-bold text-navy-800">{review.name}</p>
          <p className="text-sm text-navy-400">{review.location}</p>
        </div>
      </div>
    </article>
  );
}
