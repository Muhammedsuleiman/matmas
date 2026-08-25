import { supabase } from '../lib/supabase';

const BUCKET_NAME = 'product-images';

export async function uploadImage(file: File, path: string): Promise<string> {
  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true,
    });

  if (error) {
    console.error('uploadImage error:', error);
    throw new Error(error.message || 'Failed to upload image');
  }

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return data.publicUrl;
}

export async function deleteImage(path: string) {
  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([path]);

  if (error) throw error;
}

export async function replaceImage(file: File, path: string): Promise<string> {
  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true,
    });

  if (error) throw error;

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return data.publicUrl;
}

export function generateProductImagePath(productId: string, fileName: string): string {
  const ext = fileName.split('.').pop() || 'jpg';
  return `products/${productId}/${Date.now()}.${ext}`;
}

export function generateCategoryImagePath(categoryId: string, fileName: string): string {
  const ext = fileName.split('.').pop() || 'jpg';
  return `categories/${categoryId}/${Date.now()}.${ext}`;
}
