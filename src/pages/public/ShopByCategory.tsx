import { useParams, Link } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import ProductGrid from '../../components/products/ProductGrid';
import { useProducts } from '../../hooks/useProducts';
import { EmptyState } from '../../components/ui/EmptyState';

export default function ShopByCategory() {
  const { categoryId } = useParams();
  const { categories, loading: catsLoading } = useCategories(true);

  if (catsLoading) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-bark-500">Loading...</div>;

  if (!categoryId) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-8">Shop by Category</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/shop/category/${cat.slug || cat.id}`}
              className="block bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {cat.image_url ? (
                <div className="aspect-square bg-warm-100">
                  <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-square bg-warm-100 flex items-center justify-center text-bark-300 text-3xl">
                  &#128722;
                </div>
              )}
              <div className="p-4 text-center">
                <h3 className="font-medium text-bark-800 text-sm">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const currentCat = categories.find(c => c.slug === categoryId || c.id === categoryId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-bark-400 mb-4">
          <Link to="/shop/category" className="hover:text-bark-600 transition-colors">Categories</Link>
          <span>/</span>
          <span className="text-bark-600">{currentCat?.name || categoryId}</span>
        </div>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800">
          {currentCat?.name || 'Category'}
        </h1>
      </div>
      <CategoryProducts categoryId={currentCat?.id} />
    </div>
  );
}

function CategoryProducts({ categoryId }: { categoryId?: string }) {
  const { products, loading } = useProducts(categoryId ? { category_id: categoryId } : undefined);

  if (loading) return <div className="text-center py-16 text-bark-500">Loading products...</div>;

  if (products.length === 0) {
    return <EmptyState title="No products yet" description="Products will appear here once they are added to this category." />;
  }

  return <ProductGrid products={products} />;
}
