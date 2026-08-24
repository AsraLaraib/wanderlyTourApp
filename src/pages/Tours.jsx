// Tours page — shows all tour packages with search, destination filter,
// duration filter, price filter, and sorting. "View Details" opens a modal.
import { useState, useMemo } from 'react';
import { Package } from 'lucide-react';
import TourCard from '../components/TourCard';
import FilterBar from '../components/FilterBar';
import TourDetailsModal from '../components/TourDetailsModal';
import { tours, tourDestinations } from '../data/tours';

export default function Tours() {
  const [search, setSearch] = useState('');
  const [destination, setDestination] = useState('All');
  const [duration, setDuration] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sort, setSort] = useState('');
  const [selectedTour, setSelectedTour] = useState(null);

  // useMemo so the list only re-filters when a dependency changes
  const filtered = useMemo(() => {
    let result = [...tours];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) =>
        t.title.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    }

    if (destination !== 'All') {
      result = result.filter((t) => t.destination === destination);
    }

    // Duration filter — compare against the tour's day count
    if (duration !== 'All') {
      result = result.filter((t) => {
        if (duration === '1-4') return t.duration <= 4;
        if (duration === '5-7') return t.duration >= 5 && t.duration <= 7;
        if (duration === '8+') return t.duration >= 8;
        return true;
      });
    }

    if (priceRange !== 'All') {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter((t) => {
        if (max) return t.price >= min && t.price <= max;
        return t.price >= min;
      });
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration-asc':
        result.sort((a, b) => a.duration - b.duration);
        break;
      case 'duration-desc':
        result.sort((a, b) => b.duration - a.duration);
        break;
      default:
        break;
    }

    return result;
  }, [search, destination, duration, priceRange, sort]);

  const handleReset = () => {
    setSearch('');
    setDestination('All');
    setDuration('All');
    setPriceRange('All');
    setSort('');
  };

  const filters = [
    {
      label: 'Destination',
      value: destination,
      onChange: setDestination,
      options: tourDestinations.map((d) => ({ value: d, label: d })),
    },
    {
      label: 'Duration',
      value: duration,
      onChange: setDuration,
      options: [
        { value: 'All', label: 'Any Duration' },
        { value: '1-4', label: '1 – 4 Days' },
        { value: '5-7', label: '5 – 7 Days' },
        { value: '8+', label: '8+ Days' },
      ],
    },
    {
      label: 'Price',
      value: priceRange,
      onChange: setPriceRange,
      options: [
        { value: 'All', label: 'All Prices' },
        { value: '0-600', label: 'Under $600' },
        { value: '600-1000', label: '$600 – $1,000' },
        { value: '1000-1500', label: '$1,000 – $1,500' },
        { value: '1500-2000', label: '$1,500 – $2,000' },
      ],
    },
  ];

  const sortOptions = [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Highest Rated' },
    { value: 'duration-asc', label: 'Shortest Trip' },
    { value: 'duration-desc', label: 'Longest Trip' },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Page header */}
      <section className="relative overflow-hidden bg-navy-800 py-16 md:py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/914128/pexels-photo-914128.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Hikers on a mountain trail"
            className="h-full w-full object-cover opacity-30"
          />
        </div>
        <div className="container-w relative z-10 text-center">
          <span className="badge mb-3 bg-white/10 text-white backdrop-blur-sm border border-white/20">
            <Package size={14} /> Tour Packages
          </span>
          <h1 className="mb-3 text-4xl font-extrabold text-white md:text-5xl">
            Explore Our Tour Packages
          </h1>
          <p className="mx-auto max-w-2xl text-navy-100">
            Carefully crafted itineraries for every type of traveler. Find your perfect tour and book in minutes.
          </p>
        </div>
      </section>

      {/* Filter bar + results */}
      <section className="section-padding bg-navy-50">
        <div className="container-w">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            filters={filters}
            sortOptions={sortOptions}
            sortValue={sort}
            onSortChange={setSort}
            onReset={handleReset}
          />

          <p className="mb-6 mt-4 text-sm text-navy-500">
            Showing <strong className="text-navy-700">{filtered.length}</strong> tour{filtered.length !== 1 ? 's' : ''}
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((t, i) => (
                <TourCard key={t.id} tour={t} index={i} onViewDetails={setSelectedTour} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-12 text-center shadow-card">
              <Package className="mx-auto mb-4 text-navy-300" size={48} />
              <h3 className="mb-2 text-lg font-bold text-navy-700">No tours found</h3>
              <p className="mb-4 text-navy-500">Try adjusting your search or filters.</p>
              <button onClick={handleReset} className="btn-outline">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tour details modal */}
      {selectedTour && (
        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </div>
  );
}
