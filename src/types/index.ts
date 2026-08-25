export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AgeGroup {
  id: string;
  name: string;
  slug: string | null;
  min_age: number;
  max_age: number;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  category_id: string | null;
  age_group_id: string | null;
  availability: 'available' | 'out_of_stock';
  is_featured: boolean;
  is_new_arrival: boolean;
  is_gift: boolean;
  sizes: string[] | null;
  colors: string[] | null;
  created_at: string;
  updated_at: string;
  category?: Category;
  age_group?: AgeGroup;
  images?: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  storage_path: string;
  sort_order: number;
  created_at: string;
}

export interface StoreSettings {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}

export interface SelectionItem {
  product: Product;
  selectedSize?: string;
  selectedColor?: string;
}
