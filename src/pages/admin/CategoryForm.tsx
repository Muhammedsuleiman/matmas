import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Input, Textarea } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { createCategory, updateCategory, getCategoryById } from '../../services/categories';
import { uploadImage, deleteImage, generateCategoryImagePath } from '../../services/images';
import { showToast } from '../../components/ui/Toast';

export default function CategoryForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [existingStoragePath, setExistingStoragePath] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      getCategoryById(id).then(cat => {
        setName(cat.name);
        setSlug(cat.slug);
        setDescription(cat.description || '');
        setSortOrder(cat.sort_order.toString());
        setIsActive(cat.is_active);
        setExistingImageUrl(cat.image_url || '');
      }).catch(() => showToast('error', 'Failed to load category'));
    }
  }, [id, isEdit]);

  const generateSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      let imageUrl = existingImageUrl;
      let storagePath = existingStoragePath;

      if (imageFile) {
        if (existingStoragePath) {
          await deleteImage(existingStoragePath);
        }
        const path = generateCategoryImagePath(id || 'new', imageFile.name);
        imageUrl = await uploadImage(imageFile, path);
        storagePath = path;
      }

      const data = {
        name,
        slug: slug || generateSlug(name),
        description: description || null,
        image_url: imageUrl || null,
        sort_order: Number(sortOrder),
        is_active: isActive,
      };

      if (isEdit && id) {
        await updateCategory(id, data);
        showToast('success', 'Category updated');
      } else {
        await createCategory(data);
        showToast('success', 'Category created');
      }
      navigate('/admin/categories');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <button onClick={() => navigate('/admin/categories')} className="flex items-center gap-2 text-sm text-bark-500 hover:text-bark-700 mb-6">
        <ArrowLeft size={16} /> Back to Categories
      </button>

      <h1 className="text-2xl font-heading font-bold text-bark-800 mb-6">
        {isEdit ? 'Edit Category' : 'Add Category'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <Input label="Category Name" value={name} onChange={e => { setName(e.target.value); if (!isEdit) setSlug(generateSlug(e.target.value)); }} required placeholder="e.g. Baby Clothes" />
          <Input label="Slug" value={slug} onChange={e => setSlug(e.target.value)} placeholder="auto-generated" />
          <Textarea label="Description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional description" />
          <Input label="Sort Order" type="number" value={sortOrder} onChange={e => setSortOrder(e.target.value)} min="0" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} className="rounded border-bark-300 text-bark-700" />
            Active
          </label>
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Category Image</h2>
          {(imagePreview || existingImageUrl) && (
            <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-bark-200">
              <img src={imagePreview || existingImageUrl} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => { setImageFile(null); setImagePreview(''); setExistingImageUrl(''); }}
                className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
              >
                &times;
              </button>
            </div>
          )}
          <label className="block">
            <span className="text-sm text-bark-600 cursor-pointer hover:text-bark-800">+ Add image</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Update Category' : 'Create Category'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/admin/categories')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
