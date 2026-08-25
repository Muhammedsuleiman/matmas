import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useStoreSettings } from '../../hooks/useStoreSettings';
import { useStoreSettingsCtx } from '../../contexts/StoreSettingsContext';

export default function Footer() {
  const { settings } = useStoreSettings();
  const { whatsapp } = useStoreSettingsCtx();

  return (
    <footer className="bg-bark-800 text-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-heading font-bold text-white">Matmas</span>
              <span className="block text-sm text-warm-400">Kiddies Store</span>
            </Link>
            <p className="text-warm-400 text-sm leading-relaxed mb-4">
              Beautiful and useful products for babies and children from newborn through age 12.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-warm-300">
                <Phone size={14} />
                <span>{settings.phone || '09138740412'}</span>
              </div>
              <a
                href={`https://wa.me/${whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              {settings.email && (
                <div className="flex items-center gap-2 text-warm-300">
                  <Mail size={14} />
                  <span>{settings.email}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-warm-300">
                <MapPin size={14} />
                <span>{settings.location || 'Ilorin, Kwara State'}</span>
              </div>
              <div className="flex items-center gap-2 text-warm-300">
                <Clock size={14} />
                <span>{settings.opening_hours || 'Mon – Sat, 9AM – 5PM'}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="text-warm-400 hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/shop/age/newborn-baby" className="text-warm-400 hover:text-white transition-colors">Newborn & Baby</Link></li>
              <li><Link to="/shop/age/little-kids" className="text-warm-400 hover:text-white transition-colors">Little Kids</Link></li>
              <li><Link to="/shop/age/kids" className="text-warm-400 hover:text-white transition-colors">Kids</Link></li>
              <li><Link to="/shop/age/big-kids" className="text-warm-400 hover:text-white transition-colors">Big Kids</Link></li>
              <li><Link to="/new-arrivals" className="text-warm-400 hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/gifts" className="text-warm-400 hover:text-white transition-colors">Gifts</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop/category" className="text-warm-400 hover:text-white transition-colors">All Categories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Help</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="text-warm-400 hover:text-white transition-colors">Contact</Link></li>
              <li><span className="text-warm-400">Delivery</span></li>
              <li><span className="text-warm-400">FAQs</span></li>
              <li><span className="text-warm-400">Size Guide</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-warm-400 hover:text-white transition-colors">About Us</Link></li>
            </ul>
            <h3 className="text-white font-semibold text-sm mb-4 mt-6">Social</h3>
            <ul className="space-y-2 text-sm">
              {settings.instagram && <li><a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-warm-400 hover:text-white transition-colors">Instagram</a></li>}
              {settings.facebook && <li><a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="text-warm-400 hover:text-white transition-colors">Facebook</a></li>}
              {settings.tiktok && <li><a href={settings.tiktok} target="_blank" rel="noopener noreferrer" className="text-warm-400 hover:text-white transition-colors">TikTok</a></li>}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-bark-700 text-center text-sm text-warm-400">
          <p>&copy; {new Date().getFullYear()} Matmas Kiddies Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
