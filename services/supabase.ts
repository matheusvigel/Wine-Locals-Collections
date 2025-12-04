import { createClient } from '@supabase/supabase-js';

// NOTA: Em produção, estas chaves devem estar em variáveis de ambiente (.env)
// Ex: process.env.REACT_APP_SUPABASE_URL
// Para testar, você pode substituir as strings vazias abaixo pelas suas chaves do painel do Supabase.

const supabaseUrl = process.env.SUPABASE_URL || ''; 
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const isSupabaseConfigured = () => !!supabase;