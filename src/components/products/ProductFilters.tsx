import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useCategories } from '../../hooks/useCategories';
import { useAgeGroups } from '../../hooks/useAgeGroups';

export interface FilterState {
  category_id: string;
  age_group_id: string;
  availability: string;
  min_price: string;
  max_price: string;
  search: string;
  sort: string;
}

interface ProductFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  initialFilters?: Partial<FilterState>;
}

export default function ProductFilters({ onFilterChange, initialFilters }: ProductFiltersProps) {
  const [searchParams] = useSearchParams();
  const { categories } = useCategories(true);
  const { ageGroups } = useAgeGroups(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    category_id: searchParams.get('category_id') || initialFilters?.category_id || '',
    age_group_id: searchParams.get('age_group_id') || initialFilters?.age_group_id || '',
    availability: initialFilters?.availability || '',
    min_price: initialFilters?.min_price || '',
    max_price: initialFilters?.max_price || '',
    search: searchParams.get('search') || initialFilters?.search || '',
    sort: 'newest',
  });

  const applyFilters = useCallback(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const update = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    const cleared: FilterState = {
      category_id: '',
      age_group_id: '',
      availability: '',
      min_price: '',
      max_price: '',
      search: filters.search,
      sort: 'newest',
    };
    setFilters(cleared);
  };

  const hasActiveFilters = filters.category_id || filters.age_group_id || filters.availability || filters.min_price || filters.max_price;

  const filterContent = (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-bark-700 mb-1">Category</label>
        <select
          value={filters.category_id}
          onChange={(e) => update('category_id', e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-bark-700 mb-1">Age Group</label>
        <select
          value={filters.age_group_id}
          onChange={(e) => update('age_group_id', e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
        >
          <option value="">All Ages</option>
          {ageGroups.map(ag => (
            <option key={ag.id} value={ag.id}>{ag.name} ({ag.min_age} – {ag.max_age})</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-bark-700 mb-1">Availability</label>
        <select
          value={filters.availability}
          onChange={(e) => update('availability', e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
        >
          <option value="">All</option>
          <option value="available">Available</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-bark-700 mb-1">Price Range (&#8358;)</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.min_price}
            onChange={(e) => update('min_price', e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.max_price}
            onChange={(e) => update('max_price', e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-bark-700 mb-1">Sort</label>
        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
        >
          <option value="newest">Newest</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
          <option value="name">Name: A – Z</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center gap-1.5 text-sm text-bark-600 hover:text-bark-800 transition-colors"
        >
          <X size={14} />
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className="hidden md:block">
        {filterContent}
      </div>

      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl border border-bark-200 text-sm font-medium text-bark-700 hover:bg-warm-100 transition-colors"
      >
        <SlidersHorizontal size={16} />
        Filters
        {hasActiveFilters && (
          <span className="w-2 h-2 bg-bark-700 rounded-full" />
        )}
      </button>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setMobileOpen(false)} />
          <div className="fixed inset-x-0 bottom-0 bg-white rounded-t-2xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-bark-800">Filters</h3>
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-warm-100">
                <X size={20} />
              </button>
            </div>
            {filterContent}
            <button
              onClick={() => setMobileOpen(false)}
              className="w-full mt-4 px-4 py-3 bg-bark-700 text-white rounded-xl font-medium hover:bg-bark-800 transition-colors"
            >
              Show Results
            </button>
          </div>
        </>
      )}
    </>
  );
}

export function sortProducts(products: import('../../types').Product[], sort: string) {
  return [...products].sort((a, b) => {
    switch (sort) {
      case 'price_low': return a.price - b.price;
      case 'price_high': return b.price - a.price;
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });
}
