import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { useSelection } from '../../contexts/SelectionContext';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToSelection, isInSelection } = useSelection();
  const mainImage = product.images?.[0]?.image_url;
  const inSelection = isInSelection(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="relative aspect-[4/5] bg-warm-100 overflow-hidden">
        {mainImage ? (
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-bark-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-16 h-16">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_new_arrival && <Badge className="bg-bark-800 text-white">New</Badge>}
          {product.is_featured && <Badge className="bg-peach-100 text-peach-500">Featured</Badge>}
          {product.is_gift && <Badge className="bg-green-100 text-green-700">Gift</Badge>}
        </div>

        {product.availability === 'out_of_stock' && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="bg-white text-bark-800 px-4 py-2 rounded-full text-sm font-medium">Out of Stock</span>
          </div>
        )}

        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            to={`/product/${product.slug}`}
            className="p-2.5 bg-white rounded-full shadow-sm hover:bg-warm-50 transition-colors"
            aria-label="View product"
          >
            <Eye size={16} className="text-bark-700" />
          </Link>
          <button
            onClick={() => addToSelection(product)}
            disabled={inSelection}
            className={`p-2.5 rounded-full shadow-sm transition-colors ${
              inSelection
                ? 'bg-bark-700 text-white'
                : 'bg-white hover:bg-warm-50 text-bark-700'
            }`}
            aria-label={inSelection ? 'In selection' : 'Add to selection'}
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>

      <div className="p-4">
        {product.category && (
          <p className="text-xs text-bark-400 mb-1">{product.category.name}</p>
        )}
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-medium text-bark-800 hover:text-bark-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-lg font-semibold text-bark-700">
          <span className="text-sm font-normal text-bark-400">&#8358;</span>
          {product.price.toLocaleString()}
        </p>
      </div>
    </motion.div>
  );
}
