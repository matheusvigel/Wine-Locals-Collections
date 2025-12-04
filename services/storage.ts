import { Collection } from '../types';
import { INITIAL_COLLECTIONS } from '../data/initialData';
import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY = 'wine_locals_collections_v1';

export const storageService = {
  // Agora retorna uma Promise
  getCollections: async (): Promise<Collection[]> => {
    // 1. Tenta Supabase
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('collections')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          // Precisamos garantir que os campos JSONB venham tipados corretamente
          return data as Collection[];
        }
      } catch (e) {
        console.error('Erro ao buscar do Supabase, tentando local:', e);
      }
    }

    // 2. Fallback para LocalStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COLLECTIONS));
        return INITIAL_COLLECTIONS;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to load collections locally', e);
      return INITIAL_COLLECTIONS;
    }
  },

  saveCollection: async (collection: Collection): Promise<void> => {
    // 1. Tenta Supabase
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase
        .from('collections')
        .upsert(collection); // Upsert insere ou atualiza baseada no ID
        
      if (error) {
        console.error('Erro ao salvar no Supabase:', error);
        alert('Erro ao salvar na nuvem. Verifique o console.');
        return;
      }
    }

    // 2. Sempre salva no LocalStorage como backup/cache imediato
    const stored = localStorage.getItem(STORAGE_KEY);
    const current: Collection[] = stored ? JSON.parse(stored) : [];
    
    const index = current.findIndex(c => c.id === collection.id);
    if (index >= 0) {
      current[index] = collection;
    } else {
      current.push(collection);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  },

  deleteCollection: async (id: string): Promise<void> => {
    // 1. Tenta Supabase
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase
        .from('collections')
        .delete()
        .eq('id', id);

      if (error) console.error('Erro ao deletar do Supabase:', error);
    }

    // 2. LocalStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const current: Collection[] = JSON.parse(stored);
      const filtered = current.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
  }
};