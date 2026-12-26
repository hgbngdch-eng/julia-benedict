import React, { useMemo } from 'react';
import { useFavorites } from './FavoritesContext';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import { Star, Trash2, ArrowUpRight, Inbox } from 'lucide-react';
import { motion } from 'motion/react';

interface FavoritesSectionProps {
  onNavigate: (tab: any, selectedItem?: any) => void;
}

export const FavoritesSection: React.FC<FavoritesSectionProps> = ({ onNavigate }) => {
  const { favorites, toggleFavorite } = useFavorites();

  // Find all actual platform objects from our lists
  const favoriteItems = useMemo(() => {
    const all = [
      ...PLATFORMS.map(p => ({ ...p, tab: 'table' as const, type: 'Plataforma' })),
      ...WHITE_LABEL_PLATFORMS.map(p => ({ ...p, tab: 'whitelabel' as const, type: 'White Label' })),
      ...LLM_PLATFORMS.map(p => ({ ...p, tab: 'llm' as const, type: 'LLM Guide' })),
      ...STACK_PLATFORMS.map(p => ({ ...p, tab: 'stack' as const, type: 'Stack' })),
      ...VIRTUALIZATION_PLATFORMS.map(p => ({ ...p, tab: 'virtualization' as const, type: 'Virtualização' })),
      ...DISTRO_PLATFORMS.map(p => ({ ...p, tab: 'distros' as const, type: 'Distribuição' })),
      ...AI_OS_PLATFORMS.map(p => ({ ...p, tab: 'aios' as const, type: 'IA / Agêntico' })),
      ...APP_HOSTS_PLATFORMS.map(p => ({ ...p, tab: 'apphosts' as const, type: 'Host Integrado' })),
      ...NO_CODE_PLATFORMS.map(p => ({ ...p, tab: 'nocode' as const, type: 'No-Code' })),
    ];
    return all.filter(item => favorites.includes(item.id));
  }, [favorites]);

  const handleSelect = (item: any) => {
    if (item.tab === 'llm' || item.tab === 'stack' || item.tab === 'virtualization' || item.tab === 'distros' || item.tab === 'aios' || item.tab === 'apphosts') {
      onNavigate(item.tab, item);
    } else {
      onNavigate(item.tab, null);
    }
  };

  if (favoriteItems.length === 0) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800 rounded-3xl p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-600 border border-zinc-800">
          <Star className="w-8 h-8 opacity-40" />
        </div>
        <div className="space-y-1 max-w-sm">
          <h3 className="text-zinc-200 font-bold text-lg">Sua Lista está Vazia</h3>
          <p className="text-zinc-500 text-xs leading-relaxed">
            Navegue pelas abas do catálogo e clique no botão de <strong>Estrela</strong> para adicionar plataformas à sua lista de favoritos para acesso rápido.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
            <Star className="text-amber-500 fill-amber-500 w-5 h-5" /> Seus Favoritos
          </h2>
          <p className="text-zinc-500 text-xs mt-1">Acesso rápido e gerenciamento dos seus sistemas mais utilizados.</p>
        </div>
        <div className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-xl">
          {favoriteItems.length} plataformas salvas
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative bg-zinc-950 border border-zinc-800 hover:border-zinc-700 p-5 rounded-2xl flex flex-col justify-between space-y-4 transition-all overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 blur-2xl -mr-10 -mt-10 pointer-events-none" />

            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800/80 text-[8px] text-zinc-400 font-black tracking-widest uppercase">
                  {item.type}
                </span>
                
                <button
                  onClick={() => toggleFavorite(item.id, item.name)}
                  className="p-1.5 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-red-500 transition-colors z-10"
                  title="Remover dos Favoritos"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-zinc-500 line-clamp-2 mt-1 leading-relaxed">
                  {(item as any).focus || (item as any).description || ''}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleSelect(item)}
              className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn"
            >
              Acessar Plataforma <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/btn:text-emerald-400 transition-colors" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
