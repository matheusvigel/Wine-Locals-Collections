import { User } from '../types';
import { supabase, isSupabaseConfigured } from './supabase';

const USERS_KEY = 'wine_locals_users_v1';
const CURRENT_USER_KEY = 'wine_locals_current_user_v1';

export const authService = {
  getCurrentUser: (): User | null => {
    // Auth state síncrono é difícil com Supabase puro sem Context API.
    // Manteremos o LocalStorage como "Sessão Ativa" para o frontend,
    // mas sincronizaremos com o Supabase no login/update.
    try {
      const stored = localStorage.getItem(CURRENT_USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  },

  // Retorna Promise agora
  login: async (email: string): Promise<User | null> => {
    if (isSupabaseConfigured() && supabase) {
      // Login "Magic Link" ou Email/Senha do Supabase seria o ideal.
      // Para manter a simplicidade do protótipo atual (apenas email), 
      // vamos consultar a tabela 'profiles' que criaremos.
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .single();

      if (!error && data) {
        const user: User = {
            id: data.id,
            name: data.name,
            email: data.email,
            avatarUrl: data.avatar_url,
            savedPlaceIds: data.saved_place_ids || [],
            visitedPlaceIds: data.visited_place_ids || [],
            savedCollectionIds: data.saved_collection_ids || [],
            joinedAt: data.created_at
        };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        return user;
      }
      return null;
    }

    // Fallback Local
    const stored = localStorage.getItem(USERS_KEY);
    const users: User[] = stored ? JSON.parse(stored) : [];
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  register: async (name: string, email: string): Promise<User> => {
    const newUser: User = {
      id: isSupabaseConfigured() ? crypto.randomUUID() : `user-${Date.now()}`,
      name,
      email,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=991b1b&color=fff`,
      savedPlaceIds: [],
      visitedPlaceIds: [],
      savedCollectionIds: [],
      joinedAt: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
       // Cria registro na tabela profiles
       const { error } = await supabase
        .from('profiles')
        .insert({
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            avatar_url: newUser.avatarUrl,
            saved_place_ids: [],
            visited_place_ids: [],
            saved_collection_ids: []
        });
        
        if (error) {
            if (error.code === '23505') throw new Error('Email já cadastrado.');
            throw error;
        }
    } else {
        // Fallback Local
        const stored = localStorage.getItem(USERS_KEY);
        const users: User[] = stored ? JSON.parse(stored) : [];
        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            throw new Error('E-mail já cadastrado.');
        }
        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return newUser;
  },

  logout: async () => {
    if (isSupabaseConfigured() && supabase) {
        await supabase.auth.signOut();
    }
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  updateUser: async (user: User) => {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    
    if (isSupabaseConfigured() && supabase) {
         await supabase
        .from('profiles')
        .update({
            saved_place_ids: user.savedPlaceIds,
            visited_place_ids: user.visitedPlaceIds,
            saved_collection_ids: user.savedCollectionIds
        })
        .eq('id', user.id);
    } else {
        // Local Sync
        const stored = localStorage.getItem(USERS_KEY);
        const users: User[] = stored ? JSON.parse(stored) : [];
        const index = users.findIndex(u => u.id === user.id);
        if (index >= 0) {
            users[index] = user;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
    }
  }
};