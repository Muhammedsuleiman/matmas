import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductGrid from '../products/ProductGrid';
import { useProducts } from '../../hooks/useProducts';

export default function NewArrivals() {
  const { products, loading } = useProducts({ is_new_arrival: true, limit: 8 });

  if (loading || products.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-end justify-between mb-10"
      >
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
            New Arrivals
          </h2>
          <p className="text-bark-500">Fresh finds for your growing family</p>
        </div>
        <Link
          to="/new-arrivals"
          className="hidden sm:inline-flex text-sm font-medium text-bark-600 hover:text-bark-800 transition-colors"
        >
          View all &rarr;
        </Link>
      </motion.div>

      <ProductGrid products={products} loading={loading} />
    </section>
  );
}
