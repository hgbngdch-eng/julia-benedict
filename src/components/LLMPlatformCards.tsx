import React, { useState } from 'react';
import { Platform } from '../types';
import { Search, ChevronDown, ChevronUp, Github, ExternalLink, Zap, Cpu, HardDrive, Sparkles, Terminal, BookOpen, Layers, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LLMPlatformCardsProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const LLMPlatformCards: React.FC<LLMPlatformCardsProps> = ({ platforms, onSelect }) => {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredPlatforms = platforms.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.focus.toLowerCase().includes(search.toLowerCase()) ||
    p.subcategories.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full space-y-8">
      {/* Search Header */}
      <div className="relative bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-2xl">
        <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar frameworks, ferramentas ou aplicabilidades..."
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-14 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlatforms.map((platform) => (
          <motion.div
            key={platform.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`group relative bg-zinc-900/50 border rounded-3xl overflow-hidden transition-all duration-300 ${
              expandedId === platform.id ? 'border-emerald-500/50 ring-1 ring-emerald-500/20' : 'border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {/* Card Header */}
            <div 
              onClick={() => onSelect(platform)}
              className="p-6 cursor-pointer space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded uppercase">#{platform.position}</span>
                    <h3 className="text-xl font-black text-zinc-100 tracking-tight">{platform.name}</h3>
                  </div>
                  <p className="text-xs text-zinc-500 font-medium line-clamp-2">{platform.focus}</p>
                </div>
                <button 
                  onClick={(e) => toggleExpand(platform.id, e)}
                  className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
                >
                  {expandedId === platform.id ? <ChevronUp className="w-5 h-5 text-emerald-500" /> : <ChevronDown className="w-5 h-5 text-zinc-600" />}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {platform.subcategories.slice(0, 3).map(sub => (
                  <span key={sub} className="text-[9px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-800/50 px-2 py-1 rounded">
                    {sub}
                  </span>
                ))}
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="p-2 bg-black/30 rounded-xl border border-zinc-800/50">
                  <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">
                    {platform.metrics ? 'Performance' : 'Enterprise Ready'}
                  </div>
                  <div className="text-[10px] font-bold text-emerald-400">
                    {platform.metrics?.tokensPerSec || (platform.applicabilityMetrics?.enterpriseReady + '%') || 'N/A'}
                  </div>
                </div>
                <div className="p-2 bg-black/30 rounded-xl border border-zinc-800/50">
                  <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Dificuldade</div>
                  <div className="text-[10px] font-bold text-blue-400">{platform.difficulty}</div>
                </div>
              </div>
            </div>

            {/* Expandable Content */}
            <AnimatePresence>
              {expandedId === platform.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-zinc-800 bg-black/20"
                >
                  <div className="p-6 space-y-6">
                    {/* Implementation Guide */}
                    {(platform.implementationGuide || platform.focus) && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                          <Sparkles className="w-3 h-3" /> Guia Rápido
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed italic">
                          "{platform.implementationGuide || platform.focus}"
                        </p>
                      </div>
                    )}

                    {/* Metrics */}
                    {(platform.metrics || platform.applicabilityMetrics) && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                          <Zap className="w-3 h-3" /> Métricas Detalhadas
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {platform.metrics ? (
                            <>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Tokens/Sec</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.metrics.tokensPerSec || 'N/A'}</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">VRAM</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.metrics.vramUsage || 'N/A'}</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Latência</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.metrics.latency || 'N/A'}</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Eficiência</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.metrics.efficiency || 'N/A'}</div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Enterprise</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.applicabilityMetrics?.enterpriseReady}%</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Personal Use</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.applicabilityMetrics?.personalUse}%</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Edge Computing</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.applicabilityMetrics?.edgeComputing}%</div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-[8px] font-black text-zinc-600 uppercase">Research</div>
                                <div className="text-[10px] font-bold text-zinc-300">{platform.applicabilityMetrics?.researchFocus}%</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Hardware */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                        <Cpu className="w-3 h-3" /> Hardware Mínimo
                      </div>
                      <p className="text-xs text-zinc-300 font-mono">
                        {platform.hardwareMin}
                      </p>
                    </div>

                    {/* Install Command */}
                    {platform.installCommand && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                          <Terminal className="w-3 h-3" /> Instalação
                        </div>
                        <div className="bg-black/50 p-3 rounded-xl border border-zinc-800 font-mono text-[10px] text-emerald-500 break-all">
                          {platform.installCommand}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                      <button 
                        onClick={() => onSelect(platform)}
                        className="flex-1 py-3 bg-emerald-500 text-zinc-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center justify-center gap-2"
                      >
                        <BookOpen className="w-3 h-3" /> Detalhes Completos
                      </button>
                      {platform.repoUrl && (
                        <a 
                          href={platform.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-zinc-800 text-zinc-100 rounded-xl hover:bg-zinc-700 transition-all"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
