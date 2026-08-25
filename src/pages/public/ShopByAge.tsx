import { useParams, Link } from 'react-router-dom';
import { useAgeGroups } from '../../hooks/useAgeGroups';
import ProductGrid from '../../components/products/ProductGrid';
import { useProducts } from '../../hooks/useProducts';
import { EmptyState } from '../../components/ui/EmptyState';

export default function ShopByAge() {
  const { ageId } = useParams();
  const { ageGroups, loading: agesLoading } = useAgeGroups(true);

  if (agesLoading) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-bark-500">Loading...</div>;

  if (!ageId && !ageId) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-8">Shop by Age</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {ageGroups.map(age => (
            <Link
              key={age.id}
              to={`/shop/age/${age.slug || age.id}`}
              className="block bg-white rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
            >
              <p className="font-heading text-2xl font-bold text-bark-800 mb-1">{age.name}</p>
              <p className="text-bark-500">{age.min_age} – {age.max_age} years</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const currentAge = ageGroups.find(ag => ag.slug === ageId || ag.id === ageId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-bark-400 mb-4">
          <Link to="/shop/age" className="hover:text-bark-600 transition-colors">Shop by Age</Link>
          <span>/</span>
          <span className="text-bark-600">{currentAge?.name || ageId}</span>
        </div>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
          {currentAge?.name || 'Age Group'}
        </h1>
        {currentAge && (
          <p className="text-bark-500">{currentAge.min_age} – {currentAge.max_age} years</p>
        )}
      </div>
      <AgeProducts ageGroupId={currentAge?.id} />
    </div>
  );
}

function AgeProducts({ ageGroupId }: { ageGroupId?: string }) {
  const { products, loading } = useProducts(ageGroupId ? { age_group_id: ageGroupId } : undefined);

  if (loading) return <div className="text-center py-16 text-bark-500">Loading products...</div>;

  if (products.length === 0) {
    return <EmptyState title="No products yet" description="Products will appear here once they are added for this age group." />;
  }

  return <ProductGrid products={products} />;
}
