import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const configured = Boolean(url && anonKey);

export const supabase = configured ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = configured;

export const DATA_TABLE = 'user_data';