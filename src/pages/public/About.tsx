import { motion } from 'framer-motion';
import { useStoreSettings } from '../../hooks/useStoreSettings';

export default function About() {
  const { settings } = useStoreSettings();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-8">About Us</h1>

        <div className="prose max-w-none space-y-6 text-bark-600 leading-relaxed">
          <p className="text-lg">
            Welcome to <strong className="text-bark-800">{settings.business_name || 'Matmas Kiddies Store'}</strong>, a premium destination for baby and children&apos;s products in Ilorin, Kwara State, Nigeria.
          </p>

          <p>
            We offer a carefully curated selection of products for babies and children from newborn through age 12. Our collections include children&apos;s clothing, shoes, toys, baby care essentials, feeding items, accessories, and more.
          </p>

          <p>
            We believe that every child deserves beautiful, useful, and quality products. That is why we focus on bringing you a thoughtfully selected range of items that meet the needs of growing families.
          </p>

          <div className="bg-warm-50 rounded-2xl p-8 my-8">
            <h2 className="font-heading text-xl font-semibold text-bark-800 mb-4">Our Promise</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-peach-400 mt-2 flex-shrink-0" />
                Quality products for every stage of childhood
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-peach-400 mt-2 flex-shrink-0" />
                Personal attention and customer care
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-peach-400 mt-2 flex-shrink-0" />
                Convenient ordering through WhatsApp
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-peach-400 mt-2 flex-shrink-0" />
                Delivery available across Ilorin and beyond
              </li>
            </ul>
          </div>

          <p>
            {settings.location && `Located in ${settings.location}, we serve families looking for reliable and beautiful children's products.`}
          </p>

          <p>
            Browse our collection, and feel free to reach out through WhatsApp for any inquiries about products, availability, pricing, or delivery.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
