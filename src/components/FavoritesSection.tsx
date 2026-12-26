import React, { useMemo, useState } from 'react';
import { useFavorites } from './FavoritesContext';
import { useComparison } from './ComparisonContext';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import {
  Star,
  Trash2,
  ArrowUpRight,
  Search,
  Download,
  GitCompare,
  Sparkles,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { useToast } from './Toast';

interface FavoritesSectionProps {
  onNavigate: (tab: any, selectedItem?: any) => void;
}

export const FavoritesSection: React.FC<FavoritesSectionProps> = ({ onNavigate }) => {
  const { favorites, toggleFavorite, clearFavorites } = useFavorites();
  const { toggleCompare, isInCompare } = useComparison();
  const { showToast } = useToast();
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  // Index ALL platform catalogs across the app
  const favoriteItems = useMemo(() => {
    const all = [
      ...PLATFORMS.map(p => ({ ...p, tab: 'table' as const, type: 'Plataforma' })),
      ...WHITE_LABEL_PLATFORMS.map(p => ({ ...p, tab: 'whitelabel' as const, type: 'White Label' })),
      ...LLM_PLATFORMS.map(p => ({ ...p, tab: 'llm' as const, type: 'Motor LLM' })),
      ...STACK_PLATFORMS.map(p => ({ ...p, tab: 'stack' as const, type: 'Stack' })),
      ...VIRTUALIZATION_PLATFORMS.map(p => ({ ...p, tab: 'virtualization' as const, type: 'Virtualização' })),
      ...DISTRO_PLATFORMS.map(p => ({ ...p, tab: 'distros' as const, type: 'Sistema OS' })),
      ...AI_OS_PLATFORMS.map(p => ({ ...p, tab: 'aios' as const, type: 'Workstation IA' })),
      ...APP_HOSTS_PLATFORMS.map(p => ({ ...p, tab: 'apphosts' as const, type: 'Host de Apps' })),
      ...AGENT_PLATFORMS.map(p => ({ ...p, tab: 'agents' as const, type: 'AgentesAI Stack' })),
      ...OSINT_PLATFORMS.map(p => ({ ...p, tab: 'osint' as const, type: 'OSINT' })),
      ...NO_CODE_PLATFORMS.map(p => ({ ...p, tab: 'nocode' as const, type: 'No-Code' })),
    ];

    const seen = new Set<string>();
    return all.filter(item => {
      if (!favorites.includes(item.id) || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [favorites]);

  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(favoriteItems.map(i => i.type)));
    return ['all', ...types];
  }, [favoriteItems]);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return favoriteItems.filter(item => {
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        ((item as any).focus || '').toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [favoriteItems, selectedType, searchTerm]);

  const handleSelect = (item: any) => {
    if (
      item.tab === 'llm' ||
      item.tab === 'stack' ||
      item.tab === 'virtualization' ||
      item.tab === 'distros' ||
      item.tab === 'aios' ||
      item.tab === 'apphosts' ||
      item.tab === 'whitelabel' ||
      item.tab === 'agents' ||
      item.tab === 'osint'
    ) {
      onNavigate(item.tab, item);
    } else {
      onNavigate(item.tab, null);
    }
  };

  const handleExportMarkdown = () => {
    const md = `# ⭐ Minha Shortlist — Chimera Host Hub\n\nExportado em ${new Date().toLocaleDateString('pt-BR')} (${favoriteItems.length} itens)\n\n${favoriteItems
      .map(
        (item: any) =>
          `- **${item.name}** (${item.type}) — ${item.focus || item.description || ''}${item.repoUrl ? ` | [Repo](${item.repoUrl})` : ''}`
      )
      .join('\n')}\n`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chimera-favoritos.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Shortlist Exportada', 'Arquivo Markdown dos seus favoritos baixado.', 'success');
  };

  if (favoriteItems.length === 0) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800 rounded-3xl p-8 text-center space-y-5">
        <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-600 border border-zinc-800">
          <Star className="w-8 h-8 opacity-40" />
        </div>
        <div className="space-y-1.5 max-w-md">
          <h3 className="text-zinc-200 font-bold text-lg">Sua Lista está Vazia</h3>
          <p className="text-zinc-500 text-xs leading-relaxed">
            Navegue por Plataformas, Sistemas OS, White Labels, Motores LLM ou AgentesAI Stack e clique no ícone de <strong>Estrela</strong> para montar seu stack pessoal.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <button
            onClick={() => onNavigate('table')}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-200 transition-all"
          >
            Explorar Plataformas
          </button>
          <button
            onClick={() => onNavigate('agents')}
            className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-xs font-bold text-emerald-400 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Ver AgentesAI Stack
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Star className="text-amber-500 fill-amber-500 w-5 h-5" /> Seus Favoritos ({favoriteItems.length})
            </h2>
            <p className="text-zinc-500 text-xs mt-1">
              Shortlist unificada com acesso direto, comparação lateral e exportação em Markdown.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportMarkdown}
              className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-emerald-500" /> Exportar Shortlist (.md)
            </button>

            {!confirmClear ? (
              <button
                onClick={() => setConfirmClear(true)}
                className="px-3.5 py-2 bg-zinc-900 hover:bg-red-500/10 border border-zinc-800 hover:border-red-500/30 text-zinc-400 hover:text-red-400 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Limpar Tudo
              </button>
            ) : (
              <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 px-2.5 py-1.5 rounded-xl">
                <span className="text-[11px] font-bold text-red-400">Confirmar?</span>
                <button
                  onClick={() => {
                    clearFavorites();
                    setConfirmClear(false);
                  }}
                  className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-black rounded-lg"
                >
                  Sim
                </button>
                <button
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-[10px] font-bold rounded-lg"
                >
                  Não
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search & Type Filter */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between pt-2 border-t border-zinc-900">
          <div className="flex flex-wrap gap-1.5">
            {availableTypes.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
                  selectedType === type
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {type === 'all' ? `Todos (${favoriteItems.length})` : type}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filtrar favoritos..."
              className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
            />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const inCompare = isInCompare(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative bg-zinc-950 border border-zinc-800 hover:border-zinc-700 p-5 rounded-2xl flex flex-col justify-between space-y-4 transition-all overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 blur-2xl -mr-10 -mt-10 pointer-events-none" />

              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800/80 text-[9px] text-emerald-400 font-black tracking-widest uppercase">
                    {item.type}
                  </span>

                  <div className="flex items-center gap-1 z-10">
                    <button
                      onClick={() => toggleCompare(item as any)}
                      className={`p-1.5 rounded-lg transition-colors border ${
                        inCompare
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                          : 'border-transparent hover:bg-zinc-900 text-zinc-500 hover:text-zinc-200'
                      }`}
                      title={inCompare ? 'Na comparação' : 'Adicionar à comparação'}
                    >
                      {inCompare ? <Check className="w-3.5 h-3.5" /> : <GitCompare className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => toggleFavorite(item.id, item.name)}
                      className="p-1.5 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-red-500 transition-colors"
                      title="Remover dos Favoritos"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-2 mt-1 leading-relaxed">
                    {(item as any).focus || (item as any).description || ''}
                  </p>
                </div>

                {(item as any).hardwareMin && (
                  <div className="text-[10px] font-mono text-zinc-500 bg-zinc-900/60 border border-zinc-800/60 px-2.5 py-1 rounded-lg truncate">
                    HW Mín: {(item as any).hardwareMin}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleSelect(item)}
                className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn"
              >
                Acessar Plataforma <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/btn:text-emerald-400 transition-colors" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
