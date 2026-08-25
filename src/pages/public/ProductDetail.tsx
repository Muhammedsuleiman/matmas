import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug } from '../../services/products';
import { useSelection } from '../../contexts/SelectionContext';
import { useStoreSettingsCtx } from '../../contexts/StoreSettingsContext';
import ProductGallery from '../../components/products/ProductGallery';
import { Badge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';
import { Check, MessageCircle } from 'lucide-react';
import type { Product } from '../../types';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const { addToSelection, isInSelection } = useSelection();
  const { whatsapp } = useStoreSettingsCtx();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getProductBySlug(slug)
      .then(setProduct)
      .catch(() => setError('Product not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-heading font-bold text-bark-800 mb-2">Product Not Found</h1>
        <p className="text-bark-500 mb-6">The product you are looking for does not exist.</p>
        <Link to="/shop" className="text-bark-700 font-medium hover:text-bark-900">&larr; Back to Shop</Link>
      </div>
    );
  }

  const inSelection = isInSelection(product.id);

  const buildWhatsAppMessage = () => {
    let msg = `Hello, I am interested in this product from Matmas Kiddies Store.\n\n`;
    msg += `Product: ${product.name}\n`;
    msg += `Price: \u20A6${product.price.toLocaleString()}\n`;
    if (selectedSize) msg += `Size: ${selectedSize}\n`;
    if (selectedColor) msg += `Color: ${selectedColor}\n`;
    msg += `\nPlease let me know if it is available.`;
    return encodeURIComponent(msg);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <div className="flex items-center gap-2 text-sm text-bark-400 mb-6">
        <Link to="/shop" className="hover:text-bark-600 transition-colors">Shop</Link>
        <span>/</span>
        {product.category && (
          <>
            <Link to={`/shop/category/${product.category.slug || product.category.id}`} className="hover:text-bark-600 transition-colors">{product.category.name}</Link>
            <span>/</span>
          </>
        )}
        <span className="text-bark-600">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery images={product.images || []} productName={product.name} />

        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {product.is_new_arrival && <Badge className="bg-bark-800 text-white">New Arrival</Badge>}
              {product.is_featured && <Badge className="bg-peach-100 text-peach-500">Featured</Badge>}
              {product.is_gift && <Badge className="bg-green-100 text-green-700">Gift</Badge>}
            </div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-bark-800 mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-bark-700">
                <span className="text-sm font-normal">&#8358;</span>
                {product.price.toLocaleString()}
              </span>
              <Badge variant={product.availability === 'available' ? 'success' : 'danger'}>
                {product.availability === 'available' ? 'Available' : 'Out of Stock'}
              </Badge>
            </div>
          </div>

          {product.description && (
            <p className="text-bark-600 leading-relaxed">{product.description}</p>
          )}

          <div className="space-y-2 text-sm">
            {product.category && (
              <div className="flex gap-2">
                <span className="text-bark-400 w-24">Category:</span>
                <Link to={`/shop/category/${product.category.slug || product.category.id}`} className="text-bark-700 hover:text-bark-900 transition-colors">{product.category.name}</Link>
              </div>
            )}
            {product.age_group && (
              <div className="flex gap-2">
                <span className="text-bark-400 w-24">Age:</span>
                <Link to={`/shop/age/${product.age_group.slug || product.age_group.id}`} className="text-bark-700 hover:text-bark-900 transition-colors">{product.age_group.name} ({product.age_group.min_age} – {product.age_group.max_age})</Link>
              </div>
            )}
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-bark-700 mb-2">Size</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                      selectedSize === size
                        ? 'border-bark-700 bg-bark-700 text-white'
                        : 'border-bark-200 text-bark-600 hover:border-bark-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-bark-700 mb-2">Color</label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                      selectedColor === color
                        ? 'border-bark-700 bg-bark-700 text-white'
                        : 'border-bark-200 text-bark-600 hover:border-bark-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <a
              href={`https://wa.me/${whatsapp.replace('+', '')}?text=${buildWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
            >
              <MessageCircle size={18} />
              Order via WhatsApp
            </a>
            <button
              onClick={() => addToSelection(product, selectedSize, selectedColor)}
              disabled={inSelection}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 font-medium rounded-xl transition-colors ${
                inSelection
                  ? 'bg-bark-100 text-bark-500 cursor-default'
                  : 'border-2 border-bark-300 text-bark-700 hover:bg-warm-100'
              }`}
            >
              {inSelection ? <><Check size={18} /> In Selection</> : 'Add to Selection'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
