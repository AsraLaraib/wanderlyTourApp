// Destinations page — shows all destinations with working search, category
// filter, price filter, and sorting. All filtering is done with React state.
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import FilterBar from '../components/FilterBar';
import { destinations, destinationCategories } from '../data/destinations';

export default function Destinations() {
  // Read the `q` search param (set by the hero search bar) so the page opens
  // pre-filtered when arriving from the home page
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sort, setSort] = useState('');

  // If the URL search param changes (e.g. user searches again from hero),
  // update the local search state
  useEffect(() => {
    setSearch(searchParams.get('q') || '');
  }, [searchParams]);

  // useMemo recomputes the filtered list only when a filter changes —
  // avoids re-filtering on every render
  const filtered = useMemo(() => {
    let result = [...destinations];

    // Text search (name, country, description)
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((d) =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (category !== 'All') {
      result = result.filter((d) => d.category === category);
    }

    // Price range filter
    if (priceRange !== 'All') {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter((d) => {
        if (max) return d.price >= min && d.price <= max;
        return d.price >= min;
      });
    }

    // Sorting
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
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [search, category, priceRange, sort]);

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setPriceRange('All');
    setSort('');
  };

  const filters = [
    {
      label: 'Category',
      value: category,
      onChange: setCategory,
      options: destinationCategories.map((c) => ({ value: c, label: c })),
    },
    {
      label: 'Price',
      value: priceRange,
      onChange: setPriceRange,
      options: [
        { value: 'All', label: 'All Prices' },
        { value: '0-500', label: 'Under $500' },
        { value: '500-1000', label: '$500 – $1,000' },
        { value: '1000-2000', label: '$1,000 – $2,000' },
        { value: '2000', label: '$2,000+' },
      ],
    },
  ];

  const sortOptions = [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Highest Rated' },
    { value: 'name-asc', label: 'Name: A to Z' },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Page header */}
      <section className="relative overflow-hidden bg-navy-800 py-16 md:py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/27355461/pexels-photo-27355461.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Mountain landscape"
            className="h-full w-full object-cover opacity-30"
          />
        </div>
        <div className="container-w relative z-10 text-center">
          <span className="badge mb-3 bg-white/10 text-white backdrop-blur-sm border border-white/20">
            <MapPin size={14} /> Explore Destinations
          </span>
          <h1 className="mb-3 text-4xl font-extrabold text-white md:text-5xl">
            Find Your Dream Destination
          </h1>
          <p className="mx-auto max-w-2xl text-navy-100">
            Browse our collection of stunning destinations. Use the filters to find the perfect match for your next trip.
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

          {/* Result count */}
          <p className="mb-6 mt-4 text-sm text-navy-500">
            Showing <strong className="text-navy-700">{filtered.length}</strong> destination{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Grid or empty state */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((d, i) => (
                <DestinationCard key={d.id} destination={d} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-12 text-center shadow-card">
              <MapPin className="mx-auto mb-4 text-navy-300" size={48} />
              <h3 className="mb-2 text-lg font-bold text-navy-700">No destinations found</h3>
              <p className="mb-4 text-navy-500">Try adjusting your search or filters.</p>
              <button onClick={handleReset} className="btn-outline">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
