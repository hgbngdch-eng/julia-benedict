import React from 'react';
import { useComparison } from './ComparisonContext';
import { Sparkles, Trash2, X, Zap, ChevronRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ComparisonBarProps {
  onTriggerCompareView: () => void;
}

export const ComparisonBar: React.FC<ComparisonBarProps> = ({ onTriggerCompareView }) => {
  const { selectedPlatforms, toggleCompare, clearCompare, isCompareOpen, setIsCompareOpen } = useComparison();

  if (selectedPlatforms.length === 0 || isCompareOpen) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-xl">
      <div className="bg-zinc-950/90 border border-zinc-800/80 p-4 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20 shrink-0">
            <Zap className="w-4 h-4 text-emerald-500 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-zinc-100 uppercase tracking-tight">Comparar Plataformas</span>
              <span className="bg-emerald-500 text-zinc-950 text-[10px] font-black px-1.5 py-0.5 rounded-full">
                {selectedPlatforms.length}
              </span>
            </div>
            <div className="flex gap-1.5 mt-1 overflow-x-auto max-w-[200px] sm:max-w-[280px] no-scrollbar">
              {selectedPlatforms.map((p) => (
                <div 
                  key={p.id} 
                  className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-md text-[10px] font-bold text-zinc-300 shrink-0"
                >
                  <span className="truncate max-w-[80px]">{p.name}</span>
                  <button 
                    onClick={() => toggleCompare(p)}
                    className="text-zinc-500 hover:text-red-400 p-0.5 rounded transition-all"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearCompare}
            className="p-2 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-red-400 transition-colors"
            title="Limpar tudo"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => {
              setIsCompareOpen(true);
              onTriggerCompareView();
            }}
            className="px-4 py-2 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 shadow-lg shadow-emerald-500/20"
          >
            Comparar <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
