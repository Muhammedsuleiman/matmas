import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Input, Textarea } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { createProduct, updateProduct, getProductById, addProductImage } from '../../services/products';
import { uploadImage, deleteImage, generateProductImagePath } from '../../services/images';
import { useCategories } from '../../hooks/useCategories';
import { useAgeGroups } from '../../hooks/useAgeGroups';
import { showToast } from '../../components/ui/Toast';
import type { ProductImage } from '../../types';

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { categories } = useCategories(true);
  const { ageGroups } = useAgeGroups(true);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [ageGroupId, setAgeGroupId] = useState('');
  const [availability, setAvailability] = useState<'available' | 'out_of_stock'>('available');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [sizesText, setSizesText] = useState('');
  const [colorsText, setColorsText] = useState('');
  const [existingImages, setExistingImages] = useState<ProductImage[]>([]);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      setLoadingProduct(true);
      getProductById(id)
        .then(product => {
          setName(product.name);
          setSlug(product.slug);
          setDescription(product.description || '');
          setPrice(product.price.toString());
          setCategoryId(product.category_id || '');
          setAgeGroupId(product.age_group_id || '');
          setAvailability(product.availability);
          setIsFeatured(product.is_featured);
          setIsNewArrival(product.is_new_arrival);
          setIsGift(product.is_gift);
          setSizesText(product.sizes?.join(', ') || '');
          setColorsText(product.colors?.join(', ') || '');
          setExistingImages(product.images || []);
        })
        .catch(() => showToast('error', 'Failed to load product'))
        .finally(() => setLoadingProduct(false));
    }
  }, [id, isEdit]);

  const generateSlug = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!isEdit) {
      setSlug(generateSlug(value));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setNewImages(prev => [...prev, ...files]);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImagePreviews(prev => [...prev, ev.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeNewImage = (index: number) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = async (image: ProductImage) => {
    try {
      if (image.storage_path) {
        await deleteImage(image.storage_path);
      }
      setExistingImages(prev => prev.filter(img => img.id !== image.id));
      showToast('success', 'Image removed');
    } catch {
      showToast('error', 'Failed to remove image');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const sizes = sizesText ? sizesText.split(',').map(s => s.trim()).filter(Boolean) : [];
      const colors = colorsText ? colorsText.split(',').map(c => c.trim()).filter(Boolean) : [];

      const productData = {
        name,
        slug: slug || generateSlug(name),
        description: description || null,
        price: Number(price),
        category_id: categoryId || null,
        age_group_id: ageGroupId || null,
        availability,
        is_featured: isFeatured,
        is_new_arrival: isNewArrival,
        is_gift: isGift,
        sizes: sizes.length > 0 ? sizes : null,
        colors: colors.length > 0 ? colors : null,
      };

      let productId: string;

      if (isEdit && id) {
        const updated = await updateProduct(id, productData);
        productId = updated.id;
      } else {
        const created = await createProduct(productData);
        productId = created.id;
      }

      for (let i = 0; i < newImages.length; i++) {
        const file = newImages[i];
        const path = generateProductImagePath(productId, file.name);
        const url = await uploadImage(file, path);
        await addProductImage({
          product_id: productId,
          image_url: url,
          storage_path: path,
          sort_order: existingImages.length + i,
        });
      }

      showToast('success', isEdit ? 'Product updated successfully' : 'Product created successfully');
      navigate('/admin/products');
    } catch (err: unknown) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  if (loadingProduct) {
    return <div className="text-center py-12 text-bark-500">Loading product...</div>;
  }

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate('/admin/products')} className="flex items-center gap-2 text-sm text-bark-500 hover:text-bark-700 mb-6">
        <ArrowLeft size={16} /> Back to Products
      </button>

      <h1 className="text-2xl font-heading font-bold text-bark-800 mb-6">
        {isEdit ? 'Edit Product' : 'Add Product'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Basic Info</h2>
          <Input label="Product Name" value={name} onChange={e => handleNameChange(e.target.value)} required placeholder="e.g. Pink Floral Baby Dress" />
          <Input label="Slug" value={slug} onChange={e => setSlug(e.target.value)} placeholder="auto-generated" />
          <Textarea label="Description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe this product..." />
          <Input label="Price (₦)" type="number" value={price} onChange={e => setPrice(e.target.value)} required min="0" step="100" />
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Classification</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-bark-700 mb-1">Category</label>
              <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none">
                <option value="">No Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-bark-700 mb-1">Age Group</label>
              <select value={ageGroupId} onChange={e => setAgeGroupId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none">
                <option value="">No Age Group</option>
                {ageGroups.map(ag => <option key={ag.id} value={ag.id}>{ag.name} ({ag.min_age} – {ag.max_age})</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-bark-700 mb-1">Availability</label>
            <select value={availability} onChange={e => setAvailability(e.target.value as 'available' | 'out_of_stock')} className="w-full px-4 py-2.5 rounded-xl border border-bark-200 bg-white text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none">
              <option value="available">Available</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Options</h2>
          <Input label="Sizes (comma separated)" value={sizesText} onChange={e => setSizesText(e.target.value)} placeholder="e.g. 0-3M, 3-6M, 6-12M" />
          <Input label="Colors (comma separated)" value={colorsText} onChange={e => setColorsText(e.target.value)} placeholder="e.g. Pink, White, Blue" />
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Status</h2>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="rounded border-bark-300 text-bark-700 focus:ring-bark-400" />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isNewArrival} onChange={e => setIsNewArrival(e.target.checked)} className="rounded border-bark-300 text-bark-700 focus:ring-bark-400" />
              New Arrival
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isGift} onChange={e => setIsGift(e.target.checked)} className="rounded border-bark-300 text-bark-700 focus:ring-bark-400" />
              Gift
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Images</h2>
          {existingImages.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {existingImages.map(img => (
                <div key={img.id} className="relative w-24 h-24 rounded-xl overflow-hidden border border-bark-200">
                  <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(img)}
                    className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
          {imagePreviews.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {imagePreviews.map((preview, i) => (
                <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-bark-200">
                  <img src={preview} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewImage(i)}
                    className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="block">
            <span className="text-sm text-bark-600 cursor-pointer hover:text-bark-800 transition-colors">
              + Add images
            </span>
            <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
          </label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/admin/products')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
