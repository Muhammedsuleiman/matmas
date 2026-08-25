import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAgeGroups } from '../../hooks/useAgeGroups';
import { Spinner } from '../ui/Spinner';

const AGE_COLORS = [
  'from-rose-100 to-rose-200',
  'from-lavender-100 to-lavender-200',
  'from-sky-100 to-sky-200',
  'from-mint-100 to-mint-200',
];

const AGE_IMAGES = [
  'https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?w=400&q=80',
  'https://images.unsplash.com/photo-1501686637-b7aa9c48a882?w=400&q=80',
  'https://images.unsplash.com/photo-1509781827353-fb95c262fc40?w=400&q=80',
  'https://images.unsplash.com/photo-1532330393533-443990a51d10?w=400&q=80',
];

export default function ShopByAge() {
  const { ageGroups, loading } = useAgeGroups(true);

  if (loading) return <div className="py-16"><Spinner /></div>;

  if (ageGroups.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-3">
          Shop by Age
        </h2>
        <p className="text-bark-500 text-lg">
          Find the perfect products for every stage
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {ageGroups.map((age, i) => (
          <motion.div
            key={age.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={`/shop/age/${age.slug || age.id}`}
              className="group block"
            >
              <div className={`relative aspect-square rounded-[2rem] bg-gradient-to-br ${AGE_COLORS[i % AGE_COLORS.length]} flex items-center justify-center overflow-hidden group-hover:scale-[1.02] transition-transform duration-300`}>
                <img
                  src={age.image_url || AGE_IMAGES[i % AGE_IMAGES.length]}
                  alt={age.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-heading text-lg font-semibold text-bark-800 group-hover:text-bark-600 transition-colors">
                  {age.name}
                </h3>
                <p className="text-sm text-bark-500">{age.min_age} – {age.max_age} years</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
