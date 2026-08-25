import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { getProducts, deleteProduct } from '../../services/products';
import { ConfirmModal } from '../../components/ui/Modal';
import { showToast } from '../../components/ui/Toast';
import type { Product } from '../../types';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts({ search: search || undefined });
      setProducts(data);
    } catch {
      showToast('error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget.id);
      setProducts(prev => prev.filter(p => p.id !== deleteTarget.id));
      showToast('success', 'Product deleted successfully');
    } catch {
      showToast('error', 'Failed to delete product');
    }
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-heading font-bold text-bark-800">Products</h1>
        <Link
          to="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-bark-700 text-white text-sm font-medium rounded-xl hover:bg-bark-800 transition-colors"
        >
          <Plus size={16} /> Add Product
        </Link>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-bark-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-bark-500">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-bark-100">
          <p className="text-bark-500 mb-4">
            {search ? 'No products match your search.' : 'No products yet. Add your first product!'}
          </p>
          {!search && (
            <Link to="/admin/products/new" className="text-bark-700 font-medium hover:text-bark-900">
              + Add Product
            </Link>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-bark-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-bark-100 text-left">
                  <th className="px-4 py-3 font-medium text-bark-600">Product</th>
                  <th className="px-4 py-3 font-medium text-bark-600">Price</th>
                  <th className="px-4 py-3 font-medium text-bark-600">Status</th>
                  <th className="px-4 py-3 font-medium text-bark-600">Flags</th>
                  <th className="px-4 py-3 font-medium text-bark-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-b border-bark-50 hover:bg-warm-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-warm-100 flex-shrink-0 overflow-hidden">
                          {product.images?.[0]?.image_url ? (
                            <img src={product.images[0].image_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-bark-300 text-xs">No img</div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-bark-800 line-clamp-1">{product.name}</p>
                          <p className="text-xs text-bark-400">{product.category?.name || 'No category'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-bark-700 whitespace-nowrap">
                      <span className="text-xs">&#8358;</span>{product.price.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        product.availability === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {product.availability === 'available' ? 'Available' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {product.is_featured && <span className="px-1.5 py-0.5 rounded text-[10px] bg-peach-100 text-peach-500 font-medium">Feat</span>}
                        {product.is_new_arrival && <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-100 text-blue-600 font-medium">New</span>}
                        {product.is_gift && <span className="px-1.5 py-0.5 rounded text-[10px] bg-green-100 text-green-700 font-medium">Gift</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          className="p-2 rounded-lg hover:bg-warm-100 text-bark-500 hover:text-bark-700 transition-colors"
                        >
                          <Pencil size={14} />
                        </Link>
                        <Link
                          to={`/product/${product.slug}`}
                          target="_blank"
                          className="p-2 rounded-lg hover:bg-warm-100 text-bark-500 hover:text-bark-700 transition-colors text-xs"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(product)}
                          className="p-2 rounded-lg hover:bg-red-50 text-bark-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
