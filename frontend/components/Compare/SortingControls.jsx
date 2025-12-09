import { FiFilter, FiArrowUp, FiArrowDown } from 'react-icons/fi';

const SORT_OPTIONS = [
  { id: 'price', label: 'Price' },
  { id: 'rating', label: 'Rating' },
  { id: 'site', label: 'Store' },
];

export default function SortingControls({ sortBy, sortOrder, onSort, productCount }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-card rounded-xl">
      <div className="flex items-center gap-2">
        <FiFilter className="text-gray-500" />
        <span className="font-semibold">Sort By:</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SORT_OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => onSort(option.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              sortBy === option.id
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <span>{option.label}</span>
            {sortBy === option.id && (
              sortOrder === 'asc' ? <FiArrowUp /> : <FiArrowDown />
            )}
          </button>
        ))}
      </div>

      <div className="text-sm text-gray-500">
        Showing <span className="font-bold text-primary-500">{productCount}</span> products
      </div>
    </div>
  );
}