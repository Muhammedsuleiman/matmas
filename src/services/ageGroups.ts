import { supabase } from '../lib/supabase';
import type { AgeGroup } from '../types';

export async function getAgeGroups(activeOnly = false) {
  let query = supabase
    .from('age_groups')
    .select('*')
    .order('sort_order');

  if (activeOnly) {
    query = query.eq('is_active', true);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as AgeGroup[];
}

export async function getAgeGroupById(id: string) {
  const { data, error } = await supabase
    .from('age_groups')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as AgeGroup;
}

export async function updateAgeGroup(id: string, updates: Partial<AgeGroup>) {
  const { data, error } = await supabase
    .from('age_groups')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as AgeGroup;
}
