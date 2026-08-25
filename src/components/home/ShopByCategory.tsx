import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCategories } from '../../hooks/useCategories';
import { Spinner } from '../ui/Spinner';

const CATEGORY_ICONS: Record<string, string> = {
  'baby-clothes': '&#128086;',
  'children-clothes': '&#128085;',
  'children-shoes': '&#128098;',
  'toys': '&#127918;',
  'baby-bag-sets': '&#128092;',
  'baby-feeding-items': '&#127858;',
  'baby-toiletries': '&#128703;',
  'blankets': '&#129523;',
  'towels': '&#129524;',
  'socks': '&#128088;',
  'accessories': '&#128082;',
  'baby-strollers': '&#128694;',
  'baby-carriers': '&#128118;',
  'teddy-bears': '&#128059;',
};

export default function ShopByCategory() {
  const { categories, loading } = useCategories(true);

  if (loading) return <div className="py-16"><Spinner /></div>;

  if (categories.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto bg-warm-50 rounded-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-3">
          Shop by Category
        </h2>
        <p className="text-bark-500 text-lg">
          Explore our curated collections
        </p>
      </motion.div>

      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/shop/category/${cat.slug || cat.id}`}
              className="group block text-center"
            >
              <div className="relative aspect-square rounded-2xl bg-white shadow-sm group-hover:shadow-md transition-all duration-300 overflow-hidden flex items-center justify-center">
                {cat.image_url ? (
                  <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <span className="text-4xl" dangerouslySetInnerHTML={{ __html: CATEGORY_ICONS[cat.slug] || '&#128722;' }} />
                )}
              </div>
              <h3 className="mt-3 text-sm font-medium text-bark-700 group-hover:text-bark-900 transition-colors line-clamp-2">
                {cat.name}
              </h3>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/shop/category"
          className="inline-flex items-center px-6 py-3 border-2 border-bark-300 text-bark-700 font-medium rounded-full hover:bg-white transition-colors"
        >
          View All Categories
        </Link>
      </div>
    </section>
  );
}
