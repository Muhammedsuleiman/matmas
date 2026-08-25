import { supabase } from '../lib/supabase';
import type { Product, ProductImage, Category, AgeGroup } from '../types';

export async function getProducts(filters?: {
  category_id?: string;
  age_group_id?: string;
  availability?: string;
  is_featured?: boolean;
  is_new_arrival?: boolean;
  is_gift?: boolean;
  search?: string;
  min_price?: number;
  max_price?: number;
  limit?: number;
  offset?: number;
}) {
  let query = supabase
    .from('products')
    .select('*, category:categories(*), age_group:age_groups(*), images:product_images(*)');

  if (filters?.category_id) {
    query = query.eq('category_id', filters.category_id);
  }
  if (filters?.age_group_id) {
    query = query.eq('age_group_id', filters.age_group_id);
  }
  if (filters?.availability) {
    query = query.eq('availability', filters.availability);
  }
  if (filters?.is_featured !== undefined) {
    query = query.eq('is_featured', filters.is_featured);
  }
  if (filters?.is_new_arrival !== undefined) {
    query = query.eq('is_new_arrival', filters.is_new_arrival);
  }
  if (filters?.is_gift !== undefined) {
    query = query.eq('is_gift', filters.is_gift);
  }
  if (filters?.min_price !== undefined) {
    query = query.gte('price', filters.min_price);
  }
  if (filters?.max_price !== undefined) {
    query = query.lte('price', filters.max_price);
  }
  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
  }

  query = query.order('created_at', { ascending: false });

  if (filters?.limit) {
    query = query.limit(filters.limit);
  }
  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as Product[];
}

export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), age_group:age_groups(*), images:product_images(*)')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data as Product;
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), age_group:age_groups(*), images:product_images(*)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Product;
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'category' | 'age_group' | 'images'>) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single();

  if (error) {
    console.error('createProduct error:', error);
    throw new Error(error.message || error.details || 'Failed to create product');
  }
  return data as Product;
}

export async function updateProduct(id: string, updates: Partial<Product>) {
  const { data, error } = await supabase
    .from('products')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Product;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function getProductImages(productId: string) {
  const { data, error } = await supabase
    .from('product_images')
    .select('*')
    .eq('product_id', productId)
    .order('sort_order');

  if (error) throw error;
  return data as ProductImage[];
}

export async function addProductImage(image: Omit<ProductImage, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('product_images')
    .insert(image)
    .select()
    .single();

  if (error) throw error;
  return data as ProductImage;
}

export async function deleteProductImage(id: string) {
  const { error } = await supabase
    .from('product_images')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function updateProductImageSortOrder(images: { id: string; sort_order: number }[]) {
  for (const img of images) {
    const { error } = await supabase
      .from('product_images')
      .update({ sort_order: img.sort_order })
      .eq('id', img.id);

    if (error) throw error;
  }
}

export async function searchProducts(search: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), age_group:age_groups(*), images:product_images(*)')
    .or(`name.ilike.%${search}%,description.ilike.%${search}%`)
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) throw error;
  return data as Product[];
}

export async function getProductCount(filters?: { category_id?: string; age_group_id?: string; is_featured?: boolean; is_new_arrival?: boolean; is_gift?: boolean }) {
  let query = supabase.from('products').select('id', { count: 'exact', head: true });

  if (filters?.category_id) query = query.eq('category_id', filters.category_id);
  if (filters?.age_group_id) query = query.eq('age_group_id', filters.age_group_id);
  if (filters?.is_featured !== undefined) query = query.eq('is_featured', filters.is_featured);
  if (filters?.is_new_arrival !== undefined) query = query.eq('is_new_arrival', filters.is_new_arrival);
  if (filters?.is_gift !== undefined) query = query.eq('is_gift', filters.is_gift);

  const { count, error } = await query;
  if (error) throw error;
  return count || 0;
}
