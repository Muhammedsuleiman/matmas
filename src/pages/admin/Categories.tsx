import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, GripVertical } from 'lucide-react';
import { getCategories, deleteCategory, getCategoryProductCount } from '../../services/categories';
import { ConfirmModal } from '../../components/ui/Modal';
import { showToast } from '../../components/ui/Toast';
import type { Category } from '../../types';

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await getCategories();
      setCategories(data);
      const counts: Record<string, number> = {};
      await Promise.all(data.map(async (cat) => {
        const count = await getCategoryProductCount(cat.id);
        counts[cat.id] = count;
      }));
      setProductCounts(counts);
    } catch {
      showToast('error', 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const count = productCounts[deleteTarget.id] || 0;
    if (count > 0) {
      showToast('error', `Cannot delete "${deleteTarget.name}" because it has ${count} product(s). Remove or reassign products first.`);
      setDeleteTarget(null);
      return;
    }
    try {
      await deleteCategory(deleteTarget.id);
      setCategories(prev => prev.filter(c => c.id !== deleteTarget.id));
      showToast('success', 'Category deleted');
    } catch {
      showToast('error', 'Failed to delete category');
    }
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-heading font-bold text-bark-800">Categories</h1>
        <Link
          to="/admin/categories/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-bark-700 text-white text-sm font-medium rounded-xl hover:bg-bark-800 transition-colors"
        >
          <Plus size={16} /> Add Category
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-bark-500">Loading...</div>
      ) : categories.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-bark-100">
          <p className="text-bark-500 mb-4">No categories yet.</p>
          <Link to="/admin/categories/new" className="text-bark-700 font-medium">+ Add Category</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-bark-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-bark-100 text-left">
                  <th className="px-4 py-3 font-medium text-bark-600 w-8"></th>
                  <th className="px-4 py-3 font-medium text-bark-600">Category</th>
                  <th className="px-4 py-3 font-medium text-bark-600">Products</th>
                  <th className="px-4 py-3 font-medium text-bark-600">Status</th>
                  <th className="px-4 py-3 font-medium text-bark-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(cat => (
                  <tr key={cat.id} className="border-b border-bark-50 hover:bg-warm-50">
                    <td className="px-4 py-3 text-bark-300">
                      <GripVertical size={14} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-warm-100 flex-shrink-0 overflow-hidden">
                          {cat.image_url ? (
                            <img src={cat.image_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-bark-300 text-xs">&#128722;</div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-bark-800">{cat.name}</p>
                          <p className="text-xs text-bark-400">Order: {cat.sort_order}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-bark-600">{productCounts[cat.id] || 0}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        cat.is_active ? 'bg-green-100 text-green-700' : 'bg-bark-100 text-bark-500'
                      }`}>
                        {cat.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/admin/categories/edit/${cat.id}`}
                          className="p-2 rounded-lg hover:bg-warm-100 text-bark-500 hover:text-bark-700 transition-colors"
                        >
                          <Pencil size={14} />
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(cat)}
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
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
}
