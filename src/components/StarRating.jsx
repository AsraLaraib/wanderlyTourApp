// StarRating renders a row of star icons based on a numeric rating (0–5).
// `showValue` optionally displays the number next to the stars.
import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, showValue = false, size = 16, className = '' }) {
  // Round to nearest half for a cleaner display
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating);
          const half = star === Math.ceil(rating) && !Number.isInteger(rating);
          return (
            <Star
              key={star}
              size={size}
              className={
                filled
                  ? 'fill-accent-400 text-accent-400'
                  : half
                    ? 'fill-accent-200 text-accent-200'
                    : 'fill-navy-200 text-navy-200'
              }
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-navy-700">{rounded.toFixed(1)}</span>
      )}
    </div>
  );
}
