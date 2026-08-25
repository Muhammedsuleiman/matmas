import { Link } from 'react-router-dom';
import Hero from '../../components/home/Hero';
import ShopByAge from '../../components/home/ShopByAge';
import ShopByCategory from '../../components/home/ShopByCategory';
import FeaturedProducts from '../../components/home/FeaturedProducts';
import NewArrivals from '../../components/home/NewArrivals';
import Gifts from '../../components/home/Gifts';

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <ShopByAge />
      <NewArrivals />
      <ShopByCategory />
      <Gifts />

      <section className="py-16 lg:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="bg-bark-800 rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            Have a question?
          </h2>
          <p className="text-warm-300 mb-6 max-w-md mx-auto">
            Chat with us on WhatsApp for instant support, product inquiries, or delivery details.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-3 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
