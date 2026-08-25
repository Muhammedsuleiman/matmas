import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductGrid from '../products/ProductGrid';
import { useProducts } from '../../hooks/useProducts';

export default function Gifts() {
  const { products, loading } = useProducts({ is_gift: true, limit: 8 });

  if (loading || products.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto bg-gradient-to-br from-peach-50 to-cream-100 rounded-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-end justify-between mb-10"
      >
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-2">
            Perfect Gifts
          </h2>
          <p className="text-bark-500">Thoughtful picks for every occasion</p>
        </div>
        <Link
          to="/gifts"
          className="hidden sm:inline-flex text-sm font-medium text-bark-600 hover:text-bark-800 transition-colors"
        >
          View all &rarr;
        </Link>
      </motion.div>

      <ProductGrid products={products} loading={loading} />
    </section>
  );
}
