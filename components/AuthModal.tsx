import React, { useState } from 'react';
import { authService } from '../services/auth';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const user = await authService.login(email);
        if (user) {
          onLoginSuccess(user);
          onClose();
        } else {
          setError('Usuário não encontrado. Verifique o e-mail ou cadastre-se.');
        }
      } else {
        if (!name.trim()) {
          setError('Por favor, insira seu nome.');
          setLoading(false);
          return;
        }
        const user = await authService.register(name, email);
        onLoginSuccess(user);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header Tabs */}
        <div className="flex border-b border-stone-100">
          <button
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${mode === 'login' ? 'bg-white text-red-800 border-b-2 border-red-800' : 'bg-stone-50 text-stone-400 hover:text-stone-600'}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Entrar
          </button>
          <button
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-wider transition-colors ${mode === 'register' ? 'bg-white text-red-800 border-b-2 border-red-800' : 'bg-stone-50 text-stone-400 hover:text-stone-600'}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Cadastrar
          </button>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black serif text-stone-900 mb-2">
              {mode === 'login' ? 'Bem-vindo de volta' : 'Junte-se aos Locals'}
            </h2>
            <p className="text-stone-500 text-sm">
              {mode === 'login' 
                ? 'Acesse suas coleções salvas e histórico.' 
                : 'Crie roteiros, salve favoritos e marque suas experiências.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nome</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-stone-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none"
                  placeholder="Seu nome"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">E-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-stone-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none"
                placeholder="seu@email.com"
              />
            </div>

            {error && (
              <p className="text-red-600 text-xs font-medium text-center bg-red-50 p-2 rounded">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-stone-900 text-white font-bold py-3 rounded-lg hover:bg-red-800 transition-colors shadow-md ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Processando...' : (mode === 'login' ? 'Entrar' : 'Criar Conta')}
            </button>
          </form>

          <div className="mt-6 text-center">
             <button onClick={onClose} className="text-xs text-stone-400 hover:text-stone-600">
               Continuar sem login
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};