import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Tag, Layers, ShoppingBag } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Stats {
  totalProducts: number;
  totalCategories: number;
  totalAgeGroups: number;
  availableProducts: number;
  featuredProducts: number;
  newArrivals: number;
  giftProducts: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalCategories: 0,
    totalAgeGroups: 0,
    availableProducts: 0,
    featuredProducts: 0,
    newArrivals: 0,
    giftProducts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [products, categories, ageGroups] = await Promise.all([
          supabase.from('products').select('id, availability, is_featured, is_new_arrival, is_gift'),
          supabase.from('categories').select('id'),
          supabase.from('age_groups').select('id'),
        ]);

        const prods = products.data || [];
        setStats({
          totalProducts: prods.length,
          totalCategories: categories.data?.length || 0,
          totalAgeGroups: ageGroups.data?.length || 0,
          availableProducts: prods.filter(p => p.availability === 'available').length,
          featuredProducts: prods.filter(p => p.is_featured).length,
          newArrivals: prods.filter(p => p.is_new_arrival).length,
          giftProducts: prods.filter(p => p.is_gift).length,
        });
      } catch {
        // stats remain 0
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'bg-blue-50 text-blue-600', link: '/admin/products' },
    { label: 'Available', value: stats.availableProducts, icon: ShoppingBag, color: 'bg-green-50 text-green-600', link: '/admin/products' },
    { label: 'Featured', value: stats.featuredProducts, icon: Tag, color: 'bg-peach-50 text-peach-500', link: '/admin/products' },
    { label: 'New Arrivals', value: stats.newArrivals, icon: Layers, color: 'bg-purple-50 text-purple-600', link: '/admin/products' },
    { label: 'Gifts', value: stats.giftProducts, icon: Package, color: 'bg-amber-50 text-amber-600', link: '/admin/products' },
    { label: 'Categories', value: stats.totalCategories, icon: Tag, color: 'bg-bark-50 text-bark-600', link: '/admin/categories' },
    { label: 'Age Groups', value: stats.totalAgeGroups, icon: Layers, color: 'bg-rose-50 text-rose-600', link: '/admin/age-groups' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-bark-800 mb-6">Dashboard</h1>

      {loading ? (
        <div className="text-bark-500">Loading statistics...</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map(card => {
            const Icon = card.icon;
            return (
              <Link key={card.label} to={card.link} className="bg-white rounded-2xl p-5 border border-bark-100 hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3`}>
                  <Icon size={18} />
                </div>
                <p className="text-2xl font-bold text-bark-800">{card.value}</p>
                <p className="text-sm text-bark-500 mt-0.5">{card.label}</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
