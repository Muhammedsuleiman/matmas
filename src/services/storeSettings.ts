import { supabase } from '../lib/supabase';

export interface StoreSetting {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}

const DEFAULT_SETTINGS: Record<string, string> = {
  business_name: 'Matmas Kiddies Store',
  phone: '09138740412',
  whatsapp: '+2349138740412',
  email: '',
  location: 'Ilorin, Kwara State, Nigeria',
  opening_hours: 'Monday – Saturday, 9:00 AM – 5:00 PM',
  instagram: '',
  facebook: '',
  tiktok: '',
};

export async function getStoreSettings(): Promise<Record<string, string>> {
  const { data, error } = await supabase
    .from('store_settings')
    .select('*');

  if (error) throw error;

  const settings: Record<string, string> = { ...DEFAULT_SETTINGS };
  if (data) {
    for (const row of data as StoreSetting[]) {
      settings[row.key] = row.value;
    }
  }
  return settings;
}

export async function updateStoreSetting(key: string, value: string) {
  const { data: existing } = await supabase
    .from('store_settings')
    .select('id')
    .eq('key', key)
    .single();

  if (existing) {
    const { error } = await supabase
      .from('store_settings')
      .update({ value, updated_at: new Date().toISOString() })
      .eq('key', key);

    if (error) throw error;
  } else {
    const { error } = await supabase
      .from('store_settings')
      .insert({ key, value });

    if (error) throw error;
  }
}

export async function updateStoreSettings(settings: Record<string, string>) {
  for (const [key, value] of Object.entries(settings)) {
    await updateStoreSetting(key, value);
  }
}
