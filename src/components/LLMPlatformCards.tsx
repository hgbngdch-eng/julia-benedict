import React, { useState, useMemo } from 'react';
import { Platform, getPlatformCost } from '../types';
import { 
  Search, ExternalLink, Cpu, 
  Terminal, Star, Copy, Check, Layers, Zap, Shield, Sparkles
} from 'lucide-react';
import { useFavorites } from './FavoritesContext';
import { useComparison } from './ComparisonContext';

interface LLMPlatformCardsProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

type LLMTabType = 'engines' | 'frameworks';
type EngineCategory = 'all' | 'local' | 'performance';

export const LLMPlatformCards: React.FC<LLMPlatformCardsProps> = ({ platforms, onSelect }) => {
  const [activeSubTab, setActiveSubTab] = useState<LLMTabType>('engines');
  const [engineCategory, setEngineCategory] = useState<EngineCategory>('all');
  const [search, setSearch] = useState('');
  const [costFilter, setCostFilter] = useState<'all' | 'Grátis' | 'Freemium' | 'Pago'>('all');
  const [copiedOllamaId, setCopiedOllamaId] = useState<string | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toggleCompare, isInCompare } = useComparison();

  // Separate platforms into engines vs frameworks
  const { enginePlatforms, frameworkPlatforms } = useMemo(() => {
    const engines: Platform[] = [];
    const frameworks: Platform[] = [];

    for (const p of platforms) {
      if (!p || !p.id) continue;
      // Frameworks: dspy, litellm, etc.
      if (['dspy', 'litellm'].includes(p.id)) {
        frameworks.push(p);
      } else {
        engines.push(p);
      }
    }
    return { enginePlatforms: engines, frameworkPlatforms: frameworks };
  }, [platforms]);

  // Filtered list based on active sub-tab
  const activeList = activeSubTab === 'engines' ? enginePlatforms : frameworkPlatforms;

  const filteredPlatforms = activeList.filter(p => {
    if (!p || !p.name) return false;
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.focus && p.focus.toLowerCase().includes(search.toLowerCase())) ||
      (p.targetAudience && p.targetAudience.toLowerCase().includes(search.toLowerCase())) ||
      (p.subcategories && p.subcategories.some(s => s.toLowerCase().includes(search.toLowerCase())));

    if (activeSubTab === 'engines' && engineCategory !== 'all') {
      const isLocal = ['ollama', 'jan', 'ramalama', 'lemonade'].includes(p.id);
      if (engineCategory === 'local' && !isLocal) return false;
      if (engineCategory === 'performance' && isLocal) return false;
    }

    if (costFilter === 'all') return matchesSearch;
    return matchesSearch && getPlatformCost(p) === costFilter;
  });

  const handleCopyOllama = (cmd: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cmd);
    setCopiedOllamaId(id);
    setTimeout(() => setCopiedOllamaId(null), 2000);
  };

  return (
    <div className="w-full space-y-6">
      {/* Sub-tab Navigation (Somente Motores e Frameworks) */}
      <div className="flex p-1.5 bg-zinc-950 rounded-2xl border border-zinc-800/80 max-w-lg mx-auto shadow-xl">
        <button
          type="button"
          onClick={() => {
            setActiveSubTab('engines');
            setEngineCategory('all');
            setSearch('');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'engines'
              ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Cpu className="w-4 h-4" /> Motores de Inferência ({enginePlatforms.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveSubTab('frameworks');
            setSearch('');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === 'frameworks'
              ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Layers className="w-4 h-4" /> Frameworks LLM ({frameworkPlatforms.length})
        </button>
      </div>

      {/* Engine sub-category filters if on engines tab */}
      {activeSubTab === 'engines' && (
        <div className="flex flex-wrap items-center justify-center gap-2 bg-zinc-950/60 p-2 rounded-xl border border-zinc-900 max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => setEngineCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              engineCategory === 'all' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Todos os Motores ({enginePlatforms.length})
          </button>
          <button
            type="button"
            onClick={() => setEngineCategory('local')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              engineCategory === 'local' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Locais & Desktop (Ollama, Jan...)
          </button>
          <button
            type="button"
            onClick={() => setEngineCategory('performance')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              engineCategory === 'performance' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Alta Performance & Servidor (vLLM, SGLang...)
          </button>
        </div>
      )}

      {/* Search & Cost Filters */}
      <div className="space-y-4">
        <div className="relative bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-2xl">
          <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
          <input
            type="text"
            placeholder={
              activeSubTab === 'engines' 
                ? "Buscar motores de inferência (Ollama, vLLM, SGLang, ExLlamaV3, KTransformers)..." 
                : "Buscar frameworks de LLM e routing (DSPy, LiteLLM)..."
            }
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-14 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Cost Filters */}
        <div className="flex flex-wrap items-center gap-2 p-3 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-xl">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2">Custo / Licença:</span>
          {(['all', 'Grátis', 'Freemium', 'Pago'] as const).map((cost) => (
            <button
              key={cost}
              type="button"
              onClick={() => setCostFilter(cost)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                costFilter === cost
                  ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
              }`}
            >
              {cost === 'all' ? 'Todos' : cost}
            </button>
          ))}
        </div>
      </div>

      {/* Platforms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlatforms.map((p) => {
          const cost = getPlatformCost(p);
          const favorite = isFavorite(p.id);
          const comparing = isInCompare(p.id);

          return (
            <div
              key={p.id}
              onClick={() => onSelect(p)}
              className="bg-zinc-950/90 border border-zinc-800/80 hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/5 cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                        {p.subcategories?.[0] || (activeSubTab === 'engines' ? 'Inference Engine' : 'Framework')}
                      </span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                        cost === 'Grátis' ? 'bg-zinc-900 border-zinc-800 text-emerald-400' :
                        cost === 'Freemium' ? 'bg-zinc-900 border-zinc-800 text-amber-400' :
                        'bg-zinc-900 border-zinc-800 text-rose-400'
                      }`}>
                        {cost}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                      {p.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompare(p);
                      }}
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${
                        comparing ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                      }`}
                      title={comparing ? 'Remover da comparação' : 'Comparar plataforma'}
                    >
                      <Layers className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(p.id, p.name);
                      }}
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${
                        favorite ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
                      }`}
                      title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                    >
                      <Star className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                  {p.focus}
                </p>
              </div>

              <div className="space-y-4 pt-4 mt-6 border-t border-zinc-900 relative z-10">
                {p.installCommand && (
                  <div 
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800/80 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-300"
                  >
                    <div className="flex items-center gap-2 truncate mr-2">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{p.installCommand}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopyOllama(p.installCommand!, p.id, e)}
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors shrink-0 cursor-pointer"
                      title="Copiar comando"
                    >
                      {copiedOllamaId === p.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500 font-mono text-[11px]">
                    Dif: <strong className="text-zinc-300">{p.difficulty}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
                        title="Repositório GitHub"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Ver Detalhes →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
