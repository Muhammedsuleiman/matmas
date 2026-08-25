import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, MessageCircle } from 'lucide-react';
import { useSelection } from '../../contexts/SelectionContext';
import { useStoreSettingsCtx } from '../../contexts/StoreSettingsContext';
import { EmptyState } from '../../components/ui/EmptyState';

export default function Selection() {
  const { items, removeFromSelection, clearSelection, sendSelectionWhatsApp } = useSelection();
  const { whatsapp } = useStoreSettingsCtx();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold text-bark-800 mb-1">My Selection</h1>
            <p className="text-bark-500 text-sm">
              Your curated list of products. Send it to us on WhatsApp to place your order.
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearSelection}
              className="text-sm text-bark-500 hover:text-red-500 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="Your selection is empty"
            description="Browse our products and add items you are interested in."
          />
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-bark-100">
                  <div className="w-20 h-20 rounded-xl bg-warm-100 flex-shrink-0 overflow-hidden">
                    {item.product.images?.[0]?.image_url ? (
                      <img src={item.product.images[0].image_url} alt={item.product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-bark-300">
                        &#128722;
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.slug}`} className="font-medium text-bark-800 hover:text-bark-600 transition-colors line-clamp-1">
                      {item.product.name}
                    </Link>
                    <p className="text-bark-600 mt-0.5">
                      <span className="text-xs">&#8358;</span>{item.product.price.toLocaleString()}
                    </p>
                    <div className="flex gap-2 mt-1 text-xs text-bark-400">
                      {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                      {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromSelection(item.product.id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-bark-400 hover:text-red-500 transition-colors"
                    aria-label="Remove from selection"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-warm-50 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-bark-600">Total ({items.length} item{items.length !== 1 ? 's' : ''})</span>
                <span className="text-xl font-bold text-bark-800">
                  <span className="text-sm font-normal">&#8358;</span>
                  {items.reduce((sum, item) => sum + item.product.price, 0).toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-bark-400 mb-4">
                Final pricing and availability will be confirmed via WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${whatsapp.replace('+', '')}?text=${encodeURIComponent(
                    (() => {
                      let msg = 'Hello, I am interested in the following products from Matmas Kiddies Store:\n\n';
                      items.forEach((item, i) => {
                        msg += `${i + 1}. ${item.product.name}\n   Price: \u20A6${item.product.price.toLocaleString()}\n`;
                        if (item.selectedSize) msg += `   Size: ${item.selectedSize}\n`;
                        if (item.selectedColor) msg += `   Color: ${item.selectedColor}\n`;
                      });
                      msg += '\nPlease let me know about availability and delivery. Thank you!';
                      return msg;
                    })()
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
                >
                  <MessageCircle size={18} />
                  Send My Selection on WhatsApp
                </a>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
