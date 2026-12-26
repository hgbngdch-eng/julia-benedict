import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from './Toast';

interface FavoritesContextType {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string, name: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const { showToast } = useToast();

  // Load favorites on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('chimera_favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error reading favorites from localStorage', e);
    }
  }, []);

  const isFavorite = useCallback((id: string) => {
    return favorites.includes(id);
  }, [favorites]);

  const toggleFavorite = useCallback((id: string, name: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id];
      
      // Save to localStorage
      localStorage.setItem('chimera_favorites', JSON.stringify(updated));

      // Show toast
      if (prev.includes(id)) {
        showToast('Removido dos Favoritos', `${name} foi removido da sua lista pessoal.`, 'info');
      } else {
        showToast('Adicionado aos Favoritos', `${name} foi adicionado à sua lista pessoal.`, 'success');
      }

      return updated;
    });
  }, [showToast]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    localStorage.setItem('chimera_favorites', JSON.stringify([]));
    showToast('Favoritos Limpos', 'Todos os itens foram removidos da sua lista.', 'info');
  }, [showToast]);

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};
