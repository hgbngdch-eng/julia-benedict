import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, CornerDownLeft, Sparkles, Star, ArrowUpRight, Zap, Cpu, Layers, BookOpen, Building2, ShieldOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import { LLM_MODELS_LIST } from '../llmData';
import { LLM_GLOSSARY_TERMS, LLM_MANUFACTURERS } from '../llmGlossaryData';
import { UNCENSORED_MODELS } from '../uncensoredModelsData';
import { ALL_DEV_STACKS } from '../devStackData';
import { useFavorites } from './FavoritesContext';

interface GlobalSearchProps {
  onNavigate: (tab: any, selectedItem?: any) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFavorite } = useFavorites();

  // Combine all items with source category/tab info
  const allSearchableItems = useMemo(() => {
    const items = [
      ...PLATFORMS.map(p => ({ ...p, tab: 'table' as const, type: 'Plataforma' })),
      ...WHITE_LABEL_PLATFORMS.map(p => ({ ...p, tab: 'whitelabel' as const, type: 'White Label' })),
      ...LLM_PLATFORMS.map(p => ({ ...p, tab: 'llm' as const, type: 'LLM Guide' })),
      ...STACK_PLATFORMS.map(p => ({ ...p, tab: 'stack' as const, type: 'Stack' })),
      ...VIRTUALIZATION_PLATFORMS.map(p => ({ ...p, tab: 'virtualization' as const, type: 'Virtualização' })),
      ...DISTRO_PLATFORMS.map(p => ({ ...p, tab: 'distros' as const, type: 'Distribuição' })),
      ...AI_OS_PLATFORMS.map(p => ({ ...p, tab: 'aios' as const, type: 'IA / Agêntico' })),
      ...APP_HOSTS_PLATFORMS.map(p => ({ ...p, tab: 'apphosts' as const, type: 'Host Integrado' })),
      ...NO_CODE_PLATFORMS.map(p => ({ ...p, tab: 'nocode' as const, type: 'No-Code' })),
      ...AGENT_PLATFORMS.map(p => ({ ...p, tab: 'agents' as const, type: 'Agente AI' })),
      ...OSINT_PLATFORMS.map(p => ({ ...p, tab: 'osint' as const, type: 'OSINT' })),
      ...ALL_DEV_STACKS.map(s => ({ id: s.id, name: s.name, focus: `${s.category} • ${s.technologies}`, tab: 'devstacks' as const, type: s.stackDomain === 'ai' ? 'Stack IA' : 'Stack Dev' })),
      ...LLM_MODELS_LIST.map(m => ({ id: m.id, name: m.name, focus: `${m.creator} • ${m.size} • ${m.focus}`, tab: 'llmglossary' as const, type: 'Modelo LLM' })),
      ...UNCENSORED_MODELS.map(u => ({ id: u.id, name: u.name, focus: `${u.publisher} • ${u.category} • ${u.vramQ4} • ${u.description}`, tab: 'uncensored' as const, type: 'Sem Censura' })),
      ...LLM_GLOSSARY_TERMS.map(g => ({ id: g.id, name: `${g.term} (${g.acronym || g.category})`, focus: g.definition, tab: 'llmglossary' as const, type: 'Glossário LLM' })),
      ...LLM_MANUFACTURERS.map(mf => ({ id: mf.id, name: mf.name, focus: `${mf.category} • ${mf.description}`, tab: 'llmglossary' as const, type: 'Fabricante LLM' })),
    ];
    return items;
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return allSearchableItems.filter(item => 
      (item.name && item.name.toLowerCase().includes(lower)) ||
      ((item as any).focus && (item as any).focus.toLowerCase().includes(lower)) ||
      ((item as any).description && (item as any).description.toLowerCase().includes(lower))
    ).slice(0, 10);
  }, [query, allSearchableItems]);

  // Click outside close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: any) => {
    setQuery('');
    setIsOpen(false);
    if (item.tab === 'llm' || item.tab === 'stack' || item.tab === 'virtualization' || item.tab === 'distros' || item.tab === 'aios' || item.tab === 'apphosts' || item.tab === 'agents' || item.tab === 'osint' || item.tab === 'llmglossary' || item.tab === 'uncensored') {
      onNavigate(item.tab, item);
    } else {
      onNavigate(item.tab, null);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto z-40">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Pesquise em todo o catálogo (ex: Qwen3.5, Gemma 4, DeepSeek-V4.1, Dolphin, Abliterated, KTransformers...)"
          className="w-full bg-zinc-950/80 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all text-sm placeholder:text-zinc-500 shadow-2xl backdrop-blur-md"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        {query && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded flex items-center gap-1">
            ESC
          </span>
        )}
      </div>

      <AnimatePresence>
        {isOpen && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute left-0 right-0 mt-3 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl z-50 max-h-[420px] overflow-y-auto"
          >
            <div className="p-3 border-b border-zinc-900 bg-zinc-900/10 flex items-center justify-between">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Resultados da Busca</span>
              <span className="text-[10px] font-mono text-emerald-500 font-bold">{results.length} encontrados</span>
            </div>

            {results.length > 0 ? (
              <div className="p-2 divide-y divide-zinc-900/50">
                {results.map((item) => (
                  <div
                    key={`${item.tab}-${item.id}`}
                    onClick={() => handleSelect(item)}
                    className="p-3 rounded-xl hover:bg-zinc-900/80 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all shrink-0">
                        {item.type === 'Sem Censura' ? <ShieldOff className="w-4 h-4" /> :
                         item.type === 'Glossário LLM' ? <BookOpen className="w-4 h-4" /> :
                         item.type === 'Fabricante LLM' ? <Building2 className="w-4 h-4" /> :
                         item.type === 'Modelo LLM' ? <Sparkles className="w-4 h-4" /> :
                         item.tab === 'nocode' ? <Zap className="w-4 h-4" /> :
                         <Layers className="w-4 h-4" />}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors truncate">{item.name}</span>
                          <span className="px-1.5 py-0.5 rounded bg-zinc-900 text-[8px] text-zinc-500 uppercase font-black tracking-wider border border-zinc-800 shrink-0">
                            {item.type}
                          </span>
                          {isFavorite(item.id) && (
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 truncate mt-0.5">
                          {(item as any).focus || (item as any).description || ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9px] font-black text-zinc-600 uppercase tracking-wider group-hover:text-emerald-500 transition-colors flex items-center gap-1">
                        Ver <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-zinc-500 text-sm">
                Nenhum resultado encontrado para <strong className="text-zinc-400">"{query}"</strong>.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
