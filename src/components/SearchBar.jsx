// SearchBar — the hero search panel.
// Controlled inputs update local state; on submit the parent receives the
// query and can filter destinations/tours accordingly.
import { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

export default function SearchBar({ onSearch }) {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ destination, date, travelers });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-3 rounded-2xl bg-white/95 p-4 shadow-card-hover backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
    >
      {/* Destination input */}
      <div className="flex flex-col gap-1">
        <label htmlFor="dest" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
          <MapPin size={14} /> Destination
        </label>
        <input
          id="dest"
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Where to?"
          className="input-field !py-2.5"
        />
      </div>

      {/* Travel date */}
      <div className="flex flex-col gap-1">
        <label htmlFor="date" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
          <Calendar size={14} /> Travel Date
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input-field !py-2.5"
        />
      </div>

      {/* Number of travelers */}
      <div className="flex flex-col gap-1">
        <label htmlFor="travelers" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
          <Users size={14} /> Travelers
        </label>
        <select
          id="travelers"
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          className="input-field !py-2.5"
        >
          <option value="">Any</option>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
          ))}
          <option value="7">7+ People</option>
        </select>
      </div>

      {/* Search button */}
      <button type="submit" className="btn-primary !w-full">
        <Search size={18} />
        Search
      </button>
    </form>
  );
}
