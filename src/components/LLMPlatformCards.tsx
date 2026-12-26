import React, { useState } from 'react';
import { Platform, getPlatformCost } from '../types';
import { 
  Search, ChevronDown, ChevronUp, Github, ExternalLink, Zap, Cpu, HardDrive, 
  Sparkles, Terminal, BookOpen, Star, Filter, Shield, Info, ArrowRight, Server, Award, GitCompare,
  Copy, Check, Building2, Layers, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useFavorites } from './FavoritesContext';
import { useComparison } from './ComparisonContext';
import { LLM_MODELS_LIST, LLMModel } from '../llmData';
import { LLMGlossary } from './LLMGlossary';
import { ModelDetailView } from './ModelDetailView';
import { buildCatalogLLMModelProfile } from '../lib/modelProfile';

interface LLMPlatformCardsProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const LLMPlatformCards: React.FC<LLMPlatformCardsProps> = ({ platforms, onSelect }) => {
  const [activeSubTab, setActiveSubTab] = useState<'frameworks' | 'models' | 'glossary'>('frameworks');
  const [search, setSearch] = useState('');
  const [costFilter, setCostFilter] = useState<'all' | 'Grátis' | 'Freemium' | 'Pago'>('all');
  const [modelSearch, setModelSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modelTypeFilter, setModelTypeFilter] = useState<'all' | 'open' | 'closed'>('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [copiedOllamaId, setCopiedOllamaId] = useState<string | null>(null);
  const [selectedLLMModel, setSelectedLLMModel] = useState<LLMModel | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toggleCompare, isInCompare } = useComparison();

  // Specialties list
  const specialtiesList = ['all', 'Reasoning', 'Coding', 'Vision / VLM', 'Local 24GB', 'Edge Computing', 'General Intelligence'];

  // Filters for frameworks
  const filteredPlatforms = platforms.filter(p => {
    if (!p || !p.name) return false;
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.focus && p.focus.toLowerCase().includes(search.toLowerCase())) ||
      (p.subcategories && p.subcategories.some(s => s.toLowerCase().includes(search.toLowerCase())));

    if (costFilter === 'all') return matchesSearch;
    return matchesSearch && getPlatformCost(p) === costFilter;
  });

  // Filters for models
  const filteredModels = LLM_MODELS_LIST.filter(m => {
    const matchesSearch = 
      m.name.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.creator.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.focus.toLowerCase().includes(modelSearch.toLowerCase()) ||
      m.optimalRunner.toLowerCase().includes(modelSearch.toLowerCase()) ||
      (m.architecture && m.architecture.toLowerCase().includes(modelSearch.toLowerCase())) ||
      (m.specialties && m.specialties.some(s => s.toLowerCase().includes(modelSearch.toLowerCase())));
    
    const matchesType = modelTypeFilter === 'all' || m.type === modelTypeFilter;
    const matchesSpecialty = selectedSpecialty === 'all' || (m.specialties && m.specialties.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase())));
    return matchesSearch && matchesType && matchesSpecialty;
  });

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSelectRunner = (runnerName: string) => {
    // Find runner platform by name match
    const found = platforms.find(p => p && p.name && (p.name.toLowerCase().includes(runnerName.toLowerCase()) || runnerName.toLowerCase().includes(p.name.toLowerCase())));
    if (found) {
      onSelect(found);
    } else {
      // If not exact match, switch to frameworks tab and search for it
      setActiveSubTab('frameworks');
      setSearch(runnerName);
    }
  };

  const handleCopyOllama = (cmd: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cmd);
    setCopiedOllamaId(id);
    setTimeout(() => setCopiedOllamaId(null), 2000);
  };

  return (
    <div className="w-full space-y-6">
      {/* Sub-tab Navigation */}
      <div className="flex p-1.5 bg-zinc-950 rounded-2xl border border-zinc-800/80 max-w-2xl mx-auto shadow-xl">
        <button
          onClick={() => setActiveSubTab('frameworks')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
            activeSubTab === 'frameworks'
              ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Cpu className="w-4 h-4" /> Motores & Frameworks ({platforms.length})
        </button>
        <button
          onClick={() => setActiveSubTab('models')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
            activeSubTab === 'models'
              ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Modelos & Downloads ({LLM_MODELS_LIST.length})
        </button>
        <button
          onClick={() => setActiveSubTab('glossary')}
          className={`flex-1 py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
            activeSubTab === 'glossary'
              ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Glossário & Fabricantes
        </button>
      </div>

      {activeSubTab === 'glossary' && (
        <LLMGlossary 
          onSelectModelRunner={handleSelectRunner} 
          onFilterManufacturer={(mId) => {
            setActiveSubTab('models');
            setModelSearch(mId);
          }}
        />
      )}

      {activeSubTab === 'frameworks' && (
        <div className="space-y-6">
          {/* Frameworks Search */}
          <div className="relative bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-2xl">
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar frameworks, ferramentas ou aplicabilidades (ex: Ollama, vLLM, SGLang, LangGraph)..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-14 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Cost Filters */}
          <div className="flex flex-wrap items-center gap-2 p-3 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-xl">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-zinc-500" /> Custo Estimado:
            </span>
            {(['all', 'Grátis', 'Freemium', 'Pago'] as const).map((cost) => (
              <button
                key={cost}
                onClick={() => setCostFilter(cost)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  costFilter === cost
                    ? 'bg-emerald-500 text-zinc-950 font-black shadow-md shadow-emerald-500/10'
                    : 'bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                }`}
              >
                {cost === 'all' ? 'Todos' : cost}
              </button>
            ))}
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
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded uppercase font-mono">#{platform.position}</span>
                        {(() => {
                          const cost = getPlatformCost(platform);
                          return (
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase font-mono ${
                              cost === 'Grátis' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : cost === 'Freemium'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {cost}
                            </span>
                          );
                        })()}
                        <span className="text-[10px] font-bold text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">LLM Framework</span>
                      </div>
                      <h3 className="text-xl font-black text-zinc-100 group-hover:text-emerald-400 transition-colors tracking-tight">{platform.name}</h3>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(platform.id, platform.name);
                        }}
                        className={`p-2 rounded-xl transition-all ${
                          isFavorite(platform.id)
                            ? 'text-amber-400 bg-amber-400/10'
                            : 'text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800/50'
                        }`}
                        title="Favoritar"
                      >
                        <Star className={`w-4 h-4 ${isFavorite(platform.id) ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(platform);
                        }}
                        className={`p-2 rounded-xl transition-all ${
                          isInCompare(platform.id)
                            ? 'text-emerald-400 bg-emerald-400/10'
                            : 'text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800/50'
                        }`}
                        title="Comparar"
                      >
                        <GitCompare className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{platform.focus}</p>

                  {/* Subcategories */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {platform.subcategories.slice(0, 3).map((sub, sIdx) => (
                      <span key={sIdx} className="text-[10px] font-semibold text-zinc-300 bg-zinc-800/80 px-2.5 py-1 rounded-lg border border-zinc-700/50">
                        {sub}
                      </span>
                    ))}
                    {platform.subcategories.length > 3 && (
                      <span className="text-[10px] font-semibold text-zinc-500 bg-zinc-900 px-2 py-1 rounded-lg">
                        +{platform.subcategories.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Metrics Bar */}
                <div className="px-6 py-3 bg-zinc-950/60 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{platform.metrics.tokensPerSec.split(' ')[0]} t/s</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-blue-400" />
                    <span className="truncate max-w-[120px]">{platform.metrics.latency}</span>
                  </div>
                  <button
                    onClick={(e) => toggleExpand(platform.id, e)}
                    className="text-zinc-400 hover:text-zinc-200 flex items-center gap-1 text-[11px] font-bold"
                  >
                    {expandedId === platform.id ? <ChevronUp className="w-4 h-4 text-emerald-400" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Expandable Details */}
                <AnimatePresence>
                  {expandedId === platform.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-zinc-800 bg-zinc-950/90 p-6 space-y-4 text-xs"
                    >
                      {/* Detailed metrics */}
                      <div className="space-y-2">
                        <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Métricas Detalhadas</div>
                        <div className="grid grid-cols-2 gap-2 text-[11px] bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
                          <div><span className="text-zinc-500">Tokens/seg:</span> <span className="text-zinc-200 font-bold">{platform.metrics.tokensPerSec}</span></div>
                          <div><span className="text-zinc-500">Latência:</span> <span className="text-zinc-200 font-bold">{platform.metrics.latency}</span></div>
                          <div><span className="text-zinc-500">VRAM:</span> <span className="text-zinc-200 font-bold">{platform.metrics.vramUsage}</span></div>
                          <div><span className="text-zinc-500">Eficiência:</span> <span className="text-zinc-200 font-bold">{platform.metrics.efficiency}</span></div>
                        </div>
                      </div>

                      {/* Implementation Guide */}
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Guia de Implementação</div>
                        <p className="text-zinc-300 leading-relaxed bg-zinc-900/30 p-3 rounded-xl border border-zinc-800/80">
                          {platform.implementationGuide}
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'models' && (
        <div className="space-y-6">
          {/* Models Search & Filter Header */}
          <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 shadow-2xl space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar modelos de LLM (ex: DeepSeek, Llama 3.3, Qwen, Gemma, Phi-4, Vision, Math)..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
                value={modelSearch}
                onChange={(e) => setModelSearch(e.target.value)}
              />
            </div>

            {/* Type Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-zinc-900/60">
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-bold">
                <Filter className="w-4 h-4 text-emerald-500" /> Distribuição:
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setModelTypeFilter('all')}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    modelTypeFilter === 'all'
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Todos os Modelos ({LLM_MODELS_LIST.length})
                </button>
                <button
                  onClick={() => setModelTypeFilter('open')}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    modelTypeFilter === 'open'
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Pesos Abertos / Open Source
                </button>
                <button
                  onClick={() => setModelTypeFilter('closed')}
                  className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                    modelTypeFilter === 'closed'
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Proprietários (API Cloud)
                </button>
              </div>
            </div>

            {/* Specialty Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-2 border-t border-zinc-900/60">
              <span className="text-[10px] uppercase font-bold text-zinc-500 whitespace-nowrap">Especialidade:</span>
              {specialtiesList.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    selectedSpecialty === spec
                      ? 'bg-emerald-500 text-zinc-950 font-bold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                  }`}
                >
                  {spec === 'all' ? 'Todas' : spec}
                </button>
              ))}
            </div>
          </div>

          {/* Models Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map((model) => (
              <motion.div
                key={model.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setSelectedLLMModel(model)}
                className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 relative group overflow-hidden cursor-pointer"
              >
                {/* Visual decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">{model.creator}</span>
                        {model.releaseYear && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                            {model.releaseYear}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-black text-zinc-100 tracking-tight mt-0.5">{model.name}</h3>
                    </div>
                    <span className={`text-[9px] font-black px-2 py-1 rounded uppercase tracking-wider ${
                      model.type === 'open' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {model.type === 'open' ? 'Código Aberto' : 'API Cloud'}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed min-h-[48px]">{model.focus}</p>

                  {/* Architecture & Attention */}
                  {model.architecture && (
                    <div className="p-2.5 bg-zinc-950/80 rounded-xl border border-zinc-800/80 space-y-1">
                      <div className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Arquitetura & Atenção:</div>
                      <div className="text-xs font-mono text-emerald-400 font-semibold">{model.architecture}</div>
                    </div>
                  )}

                  {/* Specialties Pills */}
                  {model.specialties && model.specialties.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {model.specialties.map((sp, spIdx) => (
                        <span key={spIdx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                          {sp}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Technical Parameters */}
                  <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-mono border-t border-zinc-900/60">
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-widest">Tamanho</span>
                      <span className="text-zinc-300 font-bold">{model.size}</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-widest">Janela Contexto</span>
                      <span className="text-zinc-300 font-bold">{model.contextWindow}</span>
                    </div>
                    <div className="space-y-0.5 mt-2">
                      <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-widest">Requisito VRAM</span>
                      <span className="text-zinc-300 font-bold text-amber-500/90">{model.vramRequired}</span>
                    </div>
                    <div className="space-y-0.5 mt-2">
                      <span className="text-[9px] text-zinc-500 block uppercase font-bold tracking-widest">Licença</span>
                      <span className="text-zinc-300 font-bold truncate block" title={model.license}>{model.license}</span>
                    </div>
                  </div>

                  {/* Ollama Command if available */}
                  {model.ollamaCommand && (
                    <div className="pt-1">
                      <div className="flex items-center justify-between bg-black/60 p-2 rounded-xl border border-zinc-800 font-mono text-[11px] text-emerald-400">
                        <span className="truncate mr-2">{model.ollamaCommand}</span>
                        <button
                          onClick={(e) => handleCopyOllama(model.ollamaCommand!, model.id, e)}
                          className="p-1 hover:bg-zinc-800 rounded transition-colors text-zinc-400 hover:text-emerald-400"
                          title="Copiar comando Ollama"
                        >
                          {copiedOllamaId === model.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-900/80 space-y-3">
                  <div className="flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[10px] text-zinc-400">
                      Executor Recomendado: <strong className="text-zinc-200">{model.optimalRunner}</strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setSelectedLLMModel(model)}
                      className="w-full py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                    >
                      Abrir Página Interna <ArrowRight className="w-3 h-3" />
                    </button>

                    {/* HuggingFace / Download Link */}
                    {model.huggingFaceUrl && (
                      <a
                        href={model.huggingFaceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-zinc-800"
                      >
                        <span className="text-amber-400">HF</span> Download
                      </a>
                    )}

                    {/* Official / Console Link */}
                    {model.officialUrl && (
                      <a
                        href={model.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-xl text-[10px] font-bold transition-all border border-zinc-800 flex items-center justify-center gap-1"
                        title="Site Oficial / Documentação"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* Runner link button */}
                    {model.type === 'open' ? (
                      <button
                        onClick={() => handleSelectRunner(model.optimalRunner.split(',')[0].trim())}
                        className="flex-1 py-2.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-zinc-950 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-emerald-500/30"
                      >
                        Rodar no {model.optimalRunner.split(',')[0].trim()} <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : (
                      <a
                        href={model.officialUrl || (model.id.includes('gemini') ? 'https://aistudio.google.com' : 'https://platform.openai.com')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-zinc-950 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-blue-500/30"
                      >
                        Acessar Console <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredModels.length === 0 && (
            <div className="p-12 text-center bg-zinc-950 rounded-2xl border border-zinc-800 space-y-2">
              <Sparkles className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-sm font-semibold text-zinc-300">Nenhum modelo encontrado</p>
              <p className="text-xs text-zinc-500">Tente buscar por outro termo ou limpe os filtros de distribuição e especialidade.</p>
            </div>
          )}
        </div>
      )}

      <AnimatePresence>
        {selectedLLMModel && (
          <ModelDetailView
            profile={buildCatalogLLMModelProfile(selectedLLMModel)}
            onBack={() => setSelectedLLMModel(null)}
            onSelectEngineRunner={(eng) => {
              setSelectedLLMModel(null);
              handleSelectRunner(eng);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
