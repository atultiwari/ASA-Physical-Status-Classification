
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { CaseRecord } from '../types';

let cachedClient: SupabaseClient | null = null;
let cachedUrl = '';
let cachedKey = '';

const getClient = (url: string, key: string) => {
  if (cachedClient && cachedUrl === url && cachedKey === key) {
    return cachedClient;
  }
  cachedUrl = url;
  cachedKey = key;
  cachedClient = createClient(url, key);
  return cachedClient;
};

export const saveCase = async (url: string, key: string, data: Omit<CaseRecord, 'id' | 'created_at'>) => {
  const supabase = getClient(url, key);
  const { error } = await supabase
    .from('cases')
    .insert([data]);
  
  if (error) {
    console.error("Supabase Save Error:", error);
    // Non-blocking error for UI
  }
};

export const fetchCases = async (url: string, key: string): Promise<CaseRecord[]> => {
  const supabase = getClient(url, key);
  const { data, error } = await supabase
    .from('cases')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error("Supabase Fetch Error:", error);
    return [];
  }
  
  return (data || []) as CaseRecord[];
};
