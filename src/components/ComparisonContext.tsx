import React, { createContext, useContext, useState, useEffect } from 'react';
import { Platform } from '../types';
import { useToast } from './Toast';

interface ComparisonContextType {
  selectedPlatforms: Platform[];
  toggleCompare: (platform: Platform) => void;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(() => {
    const saved = localStorage.getItem('chimera_compare_list');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('chimera_compare_list', JSON.stringify(selectedPlatforms));
  }, [selectedPlatforms]);

  const toggleCompare = (platform: Platform) => {
    setSelectedPlatforms((prev) => {
      const exists = prev.some((p) => p.id === platform.id);
      if (exists) {
        showToast('Removido', `${platform.name} removido da comparação.`, 'info');
        return prev.filter((p) => p.id !== platform.id);
      }
      if (prev.length >= 3) {
        showToast('Limite Atingido', 'Você pode comparar no máximo 3 plataformas de cada vez.', 'error');
        return prev;
      }
      showToast('Adicionado', `${platform.name} adicionado para comparação lateral.`, 'success');
      return [...prev, platform];
    });
  };

  const isInCompare = (id: string) => {
    return selectedPlatforms.some((p) => p.id === id);
  };

  const clearCompare = () => {
    setSelectedPlatforms([]);
  };

  return (
    <ComparisonContext.Provider
      value={{
        selectedPlatforms,
        toggleCompare,
        isInCompare,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
