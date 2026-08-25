import { useProducts } from '../../hooks/useProducts';
import ProductGrid from '../../components/products/ProductGrid';
import { EmptyState } from '../../components/ui/EmptyState';

export default function Gifts() {
  const { products, loading } = useProducts({ is_gift: true, limit: 24 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
          Gifts
        </h1>
        <p className="text-bark-500">Thoughtful picks for every occasion</p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-bark-500">Loading...</div>
      ) : products.length === 0 ? (
        <EmptyState
          title="No gifts available yet"
          description="Gift products will appear here once they are marked as gifts."
        />
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
