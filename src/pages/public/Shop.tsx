import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../../components/products/ProductGrid';
import ProductFilters, { type FilterState } from '../../components/products/ProductFilters';
import { getProducts } from '../../services/products';
import type { Product } from '../../types';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    category_id: '',
    age_group_id: '',
    availability: '',
    min_price: '',
    max_price: '',
    search: searchParams.get('search') || '',
    sort: 'newest',
  });

  const fetchFilteredProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Parameters<typeof getProducts>[0] = {
        category_id: filters.category_id || undefined,
        age_group_id: filters.age_group_id || undefined,
        availability: filters.availability || undefined,
        min_price: filters.min_price ? Number(filters.min_price) : undefined,
        max_price: filters.max_price ? Number(filters.max_price) : undefined,
        search: filters.search || undefined,
      };
      let data = await getProducts(params);

      switch (filters.sort) {
        case 'price_low':
          data = [...data].sort((a, b) => a.price - b.price);
          break;
        case 'price_high':
          data = [...data].sort((a, b) => b.price - a.price);
          break;
        case 'name':
          data = [...data].sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          break;
      }

      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchFilteredProducts();
  }, [fetchFilteredProducts]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
          {filters.search ? `Results for "${filters.search}"` : 'Shop All'}
        </h1>
        <p className="text-bark-500">
          {loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <ProductFilters onFilterChange={setFilters} initialFilters={filters} />
        </div>
        <div className="flex-1">
          <ProductGrid products={products} loading={loading} />
        </div>
      </div>
    </div>
  );
}
