import { useProducts } from '../../hooks/useProducts';
import ProductGrid from '../../components/products/ProductGrid';
import { EmptyState } from '../../components/ui/EmptyState';

export default function NewArrivals() {
  const { products, loading } = useProducts({ is_new_arrival: true, limit: 24 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
          New Arrivals
        </h1>
        <p className="text-bark-500">Fresh finds for your growing family</p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-bark-500">Loading...</div>
      ) : products.length === 0 ? (
        <EmptyState
          title="No new arrivals yet"
          description="New products will appear here once they are marked as new arrivals."
        />
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
