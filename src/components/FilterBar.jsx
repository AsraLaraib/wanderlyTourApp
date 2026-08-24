// FilterBar — reusable filter + sort bar for the Destinations and Tours pages.
// Props:
//   search: current search value
//   onSearchChange: called when the text input changes
//   filters: array of { label, value, options, onChange } dropdown configs
//   sortOptions: array of { value, label } for the sort dropdown
//   sortValue / onSortChange: current sort + setter
import { Search, SlidersHorizontal, X } from 'lucide-react';

export default function FilterBar({
  search,
  onSearchChange,
  filters = [],
  sortOptions = [],
  sortValue = '',
  onSortChange,
  onReset,
}) {
  return (
    <div className="card p-4 md:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search input */}
        <div className="relative flex-1 lg:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search destinations..."
            className="input-field !py-2.5 pl-10"
          />
        </div>

        {/* Filter dropdowns + sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-navy-400">
            <SlidersHorizontal size={18} />
            <span className="hidden text-sm font-medium sm:inline">Filters:</span>
          </div>

          {filters.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <label className="sr-only">{f.label}</label>
              <select
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                className="input-field !py-2 !px-3 text-sm"
              >
                {f.options.map((opt) => (
                  <option key={opt.value ?? opt} value={opt.value ?? opt}>
                    {opt.label ?? opt}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {/* Sort dropdown (only shown if options are provided) */}
          {sortOptions.length > 0 && (
            <div className="flex flex-col gap-1">
              <label className="sr-only">Sort by</label>
              <select
                value={sortValue}
                onChange={(e) => onSortChange(e.target.value)}
                className="input-field !py-2 !px-3 text-sm"
              >
                <option value="">Sort: Default</option>
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          )}

          {/* Reset button */}
          {onReset && (
            <button
              onClick={onReset}
              className="btn bg-navy-50 px-3 py-2 text-sm text-navy-500 hover:bg-navy-100"
            >
              <X size={16} />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
