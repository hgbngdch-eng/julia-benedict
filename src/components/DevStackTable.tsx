import React, { useState, useMemo, useEffect } from 'react';
import {
  DevStack,
  DevStackDomain,
  DEV_STACKS,
  MODERN_ALTERNATIVES,
  AI_DEV_STACKS,
  ALL_DEV_STACKS,
  RECOMMENDATIONS,
  AI_RECOMMENDATIONS,
  IMPORTANT_TIPS,
  AI_IMPORTANT_TIPS
} from '../devStackData';
import {
  Search,
  Code2,
  Rocket,
  Briefcase,
  Lightbulb,
  Info,
  ChevronRight,
  Sparkles,
  Cpu,
  CheckCircle2,
  Terminal,
  Gauge,
  Monitor,
  Server,
  Zap,
  Settings,
  Package,
  Terminal as TerminalIcon,
  Github,
  Download,
  ExternalLink,
  List,
  BookOpen,
  Bot,
  HardDrive,
  PackageCheck,
  Loader2,
  UploadCloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useServerFleet } from './ServerFleetContext';
import { useToast } from './Toast';

export const DevStackTable: React.FC = () => {
  const { getVaultItem, downloadToVault, downloadingItemId } = useServerFleet();
  const { showToast } = useToast();
  const [activeDomain, setActiveDomain] = useState<DevStackDomain>('dev');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedStack, setSelectedStack] = useState<DevStack | null>(null);
  const [hardwareTier, setHardwareTier] = useState<'low' | 'mid' | 'high'>('mid');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [density, setDensity] = useState<'compact' | 'comfortable'>(() => {
    return (localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable') || 'comfortable';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable';
      if (stored) setDensity(stored);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const devStacksCount = DEV_STACKS.length + MODERN_ALTERNATIVES.length;
  const aiStacksCount = AI_DEV_STACKS.length;

  const domainStacks = useMemo(() => {
    return activeDomain === 'dev' ? DEV_STACKS : AI_DEV_STACKS;
  }, [activeDomain]);

  const categories = useMemo(() => {
    const base = activeDomain === 'dev'
      ? [...DEV_STACKS, ...MODERN_ALTERNATIVES]
      : AI_DEV_STACKS;
    const unique = Array.from(new Set(base.map(s => s.category)));
    return ['all', ...unique];
  }, [activeDomain]);

  const filteredStacks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return domainStacks.filter(s => {
      const matchesCat = selectedCategory === 'all' || s.category === selectedCategory;
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.technologies.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.advantages.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [domainStacks, selectedCategory, search]);

  const filteredAlternatives = useMemo(() => {
    if (activeDomain !== 'dev') return [];
    const q = search.trim().toLowerCase();
    return MODERN_ALTERNATIVES.filter(s => {
      const matchesCat = selectedCategory === 'all' || s.category === selectedCategory;
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.technologies.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.advantages.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeDomain, selectedCategory, search]);

  const activeRecommendations = activeDomain === 'dev' ? RECOMMENDATIONS : AI_RECOMMENDATIONS;
  const activeTips = activeDomain === 'dev' ? IMPORTANT_TIPS : AI_IMPORTANT_TIPS;

  const handleDomainChange = (domain: DevStackDomain) => {
    setActiveDomain(domain);
    setSelectedCategory('all');
  };

  const handleCopyCmd = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1800);
  };

  return (
    <div className="w-full space-y-10">
      <AnimatePresence mode="wait">
        {!selectedStack ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-10"
          >
            {/* Header Info & Domain Switcher */}
            <div className="bg-zinc-950 border border-zinc-800 p-6 md:p-8 rounded-3xl space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-widest">
                    <Sparkles className="w-4 h-4" /> Pilhas Tecnológicas 2026
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100">
                    {activeDomain === 'dev'
                      ? 'Pilhas para Desenvolvimento de Software'
                      : 'Pilhas para Desenvolvimento em IA & com IA'}
                  </h2>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {activeDomain === 'dev'
                      ? 'Arquiteturas modernas para Web, SaaS, Edge, Mobile, Desktop e Sistemas Corporativos de alta performance.'
                      : 'Stacks especializadas para RAG, Inferência Local/Cluster, Agentes MCP, Fine-Tuning QLoRA, LLMOps e Voz/Mídia.'}
                  </p>
                </div>

                {/* Domain Switcher */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-zinc-900 border border-zinc-800 rounded-2xl shrink-0">
                  <button
                    onClick={() => handleDomainChange('dev')}
                    className={`px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      activeDomain === 'dev'
                        ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/10'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
                    }`}
                  >
                    <Code2 className="w-4 h-4" />
                    <span>Desenvolvimento</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${activeDomain === 'dev' ? 'bg-zinc-950/15 text-zinc-950' : 'bg-zinc-800 text-zinc-400'}`}>
                      {devStacksCount}
                    </span>
                  </button>
                  <button
                    onClick={() => handleDomainChange('ai')}
                    className={`px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      activeDomain === 'ai'
                        ? 'bg-purple-500 text-zinc-950 shadow-lg shadow-purple-500/10'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
                    }`}
                  >
                    <Bot className="w-4 h-4" />
                    <span>IA / com IA</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${activeDomain === 'ai' ? 'bg-zinc-950/15 text-zinc-950' : 'bg-zinc-800 text-zinc-400'}`}>
                      {aiStacksCount}
                    </span>
                  </button>
                </div>
              </div>

              {/* Category Filter Chips */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-900">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
                        isActive
                          ? activeDomain === 'ai'
                            ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                            : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                      }`}
                    >
                      {cat === 'all' ? 'Todas as Categorias' : cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search & Density Control */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder={
                    activeDomain === 'dev'
                      ? 'Buscar stack de dev (ex: Bun, Elysia, Next.js, Go, Rust, Tauri, Astro)...'
                      : 'Buscar stack de IA (ex: vLLM, Qdrant, PgVector, LangGraph, MCP, Unsloth, LiveKit)...'
                  }
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 bg-zinc-950 p-2.5 rounded-2xl border border-zinc-800 w-full lg:w-auto justify-between lg:justify-end">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
                  <List className="w-3.5 h-3.5 text-zinc-500" /> Densidade:
                </span>
                <div className="flex bg-zinc-900/50 rounded-xl p-1 border border-zinc-800">
                  <button
                    onClick={() => {
                      setDensity('compact');
                      localStorage.setItem('chimera_table_density', 'compact');
                      window.dispatchEvent(new Event('storage'));
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                      density === 'compact'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Compacto
                  </button>
                  <button
                    onClick={() => {
                      setDensity('comfortable');
                      localStorage.setItem('chimera_table_density', 'comfortable');
                      window.dispatchEvent(new Event('storage'));
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                      density === 'comfortable'
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Confortável
                  </button>
                </div>
              </div>
            </div>

            {/* Main Table */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
              <div className="min-w-[760px]">
                <div className={`grid grid-cols-[1.3fr_1.5fr_1.6fr_0.8fr_40px] gap-4 ${density === 'compact' ? 'p-3' : 'p-5'} border-b border-zinc-800 bg-zinc-900/50 text-[10px] uppercase tracking-widest font-black text-zinc-500`}>
                  <div>Stack</div>
                  <div>Tecnologias</div>
                  <div>Vantagens</div>
                  <div>Dificuldade</div>
                  <div></div>
                </div>

                <div className="divide-y divide-zinc-800/50">
                  {filteredStacks.length > 0 ? (
                    filteredStacks.map((stack) => (
                      <div
                        key={stack.id}
                        onClick={() => setSelectedStack(stack)}
                        className="group hover:bg-zinc-900/30 transition-all cursor-pointer"
                      >
                        <div className={`grid grid-cols-[1.3fr_1.5fr_1.6fr_0.8fr_40px] gap-4 ${density === 'compact' ? 'py-2.5 px-3' : 'p-5'} items-center`}>
                          <div className="space-y-1">
                            <div className="font-bold text-zinc-100 text-sm flex items-center gap-2 group-hover:text-emerald-400 transition-colors">
                              {stack.name}
                            </div>
                            <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                              activeDomain === 'ai'
                                ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}>
                              {stack.category}
                            </span>
                          </div>
                          <div className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{stack.technologies}</div>
                          <div className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{stack.advantages}</div>
                          <div>
                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                              stack.difficulty === 'Fácil' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                              stack.difficulty === 'Médio' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                              'bg-red-500/10 text-red-500 border border-red-500/20'
                            }`}>
                              {stack.difficulty}
                            </span>
                          </div>
                          <div className="flex justify-end">
                            <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-10 text-center text-zinc-500 text-sm">
                      Nenhuma pilha encontrada com os filtros atuais.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modern Alternatives (Dev Domain) */}
            {activeDomain === 'dev' && filteredAlternatives.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" /> Stacks Modernas / Desktop & Alternativas
                  </h3>
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Clique para detalhes</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {filteredAlternatives.map((alt) => (
                    <div
                      key={alt.id}
                      onClick={() => setSelectedStack(alt)}
                      className="group p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/50 transition-all cursor-pointer space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-emerald-500" />
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-bold text-zinc-100 text-sm group-hover:text-emerald-400 transition-colors">{alt.name}</div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{alt.category}</div>
                      </div>
                      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{alt.advantages}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Recommendations */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-emerald-500" />
                  {activeDomain === 'dev'
                    ? `Recomendações por Tipo de Projeto (${activeRecommendations.length} cenários)`
                    : `Arquiteturas de Referência para IA (${activeRecommendations.length} cenários)`}
                </h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  Clique em qualquer cenário para abrir a stack
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeRecommendations.map((rec, i) => {
                  const targetStack = rec.stackId
                    ? ALL_DEV_STACKS.find((s) => s.id === rec.stackId)
                    : undefined;
                  return (
                    <div
                      key={i}
                      onClick={() => targetStack && setSelectedStack(targetStack)}
                      className={`p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-5 relative overflow-hidden group flex flex-col justify-between transition-all ${
                        targetStack
                          ? `cursor-pointer ${activeDomain === 'ai' ? 'hover:border-purple-500/50' : 'hover:border-emerald-500/50'} hover:bg-zinc-900/90`
                          : ''
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-all" />

                      <div className="space-y-2 relative">
                        <div className={`text-[10px] font-black uppercase tracking-widest ${activeDomain === 'ai' ? 'text-purple-400' : 'text-emerald-500'}`}>
                          {rec.type}
                        </div>
                        <div className="text-base font-bold text-zinc-100 leading-tight group-hover:text-emerald-400 transition-colors">
                          {rec.stack}
                        </div>
                      </div>

                      <div className="space-y-4 relative">
                        <div className="p-3 rounded-xl bg-black/30 border border-zinc-800/50 text-xs text-zinc-400 italic leading-relaxed">
                          "{rec.example}"
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {rec.metrics.map((m, j) => (
                            <div key={j} className="space-y-1">
                              <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500 truncate">{m.label}</div>
                              <div className={`text-xs font-bold ${activeDomain === 'ai' ? 'text-purple-400' : 'text-emerald-500'}`}>{m.value}</div>
                            </div>
                          ))}
                        </div>

                        {targetStack && (
                          <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-bold text-zinc-400 group-hover:text-emerald-400 transition-colors">
                            <span>Abrir guia & simulador da stack</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Important Tips */}
            <section className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" />
                {activeDomain === 'dev' ? 'Boas Práticas de Engenharia' : 'Diretrizes Críticas de IA em Produção'}
              </h3>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-5">
                {activeTips.map((tip, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            {/* Detail Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedStack(null)}
                className="flex items-center gap-2 text-zinc-500 hover:text-zinc-100 transition-colors text-sm font-bold"
              >
                <ChevronRight className="w-4 h-4 rotate-180" /> Voltar para lista
              </button>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                <Code2 className="w-3 h-3" /> {selectedStack.stackDomain === 'ai' ? 'Stack de IA' : 'Stack de Dev'}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Info & Metrics */}
              <div className="lg:col-span-2 space-y-8">
                <div className="space-y-3">
                  <div className="text-[11px] font-black uppercase tracking-widest text-emerald-500">{selectedStack.category}</div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">{selectedStack.name}</h2>
                  <p className="text-zinc-300 text-sm font-mono bg-zinc-900/70 border border-zinc-800 rounded-xl px-4 py-2.5 inline-block">
                    {selectedStack.technologies}
                  </p>
                  <p className="text-zinc-400 text-lg leading-relaxed pt-1">{selectedStack.advantages}</p>
                </div>

                {/* Metrics Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedStack.metrics.map((metric, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{metric.label}</span>
                        <span className="text-emerald-500 font-mono font-bold">{metric.value}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.value}%` }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Applicability Examples */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-emerald-500" /> Exemplos de Aplicabilidade
                  </h3>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-bold text-zinc-100">{selectedStack.applicabilities}</div>
                        <p className="text-zinc-400 text-sm leading-relaxed">{selectedStack.examples}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Installation & Management */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Package className="w-5 h-5 text-emerald-500" /> Guia de Instalação
                    </h3>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                      <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                        {selectedStack.installation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Settings className="w-5 h-5 text-emerald-500" /> Manipulação & Gestão
                    </h3>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                      <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                        {selectedStack.management}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Useful Commands */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-emerald-500" /> Banco de Comandos Úteis
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedStack.commands.map((cmd, i) => (
                      <div key={i} className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                        <div className="px-4 py-2 border-b border-zinc-800 bg-zinc-800/30 text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex justify-between items-center">
                          {cmd.title}
                          <button
                            onClick={() => handleCopyCmd(cmd.cmd)}
                            className="text-emerald-500 hover:text-emerald-400 transition-colors"
                          >
                            {copiedCmd === cmd.cmd ? 'Copiado!' : 'Copiar'}
                          </button>
                        </div>
                        <div className="p-4 font-mono text-sm text-emerald-500 bg-black/50 overflow-x-auto">
                          {cmd.cmd}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* External Links */}
                {(selectedStack.githubUrl || selectedStack.downloadUrl || selectedStack.docsUrl) && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <ExternalLink className="w-5 h-5 text-emerald-500" /> Repositório, Downloads & Docs
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedStack.githubUrl && (
                        <a
                          href={selectedStack.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-all shrink-0">
                            <Github className="w-5 h-5 text-zinc-100" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-zinc-100">GitHub</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Código Fonte</div>
                          </div>
                        </a>
                      )}
                      {selectedStack.downloadUrl && (
                        <a
                          href={selectedStack.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-all shrink-0">
                            <Download className="w-5 h-5 text-emerald-500" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-zinc-100">Download / Setup</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Instalação Oficial</div>
                          </div>
                        </a>
                      )}
                      {selectedStack.docsUrl && (
                        <a
                          href={selectedStack.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-all shrink-0">
                            <BookOpen className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-zinc-100">Documentação</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Referência Oficial</div>
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Chimera Offline Vault Persistence Card */}
                <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-zinc-100 flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-emerald-400" />
                      Cofre Offline da Quimera (HD Local)
                    </div>
                    {getVaultItem(selectedStack.id) ? (
                      <p className="text-xs text-emerald-400">
                        Esta pilha já está baixada e setorizada em <code>{getVaultItem(selectedStack.id)!.relativePath}</code> ({(getVaultItem(selectedStack.id)!.sizeBytes / 1024).toFixed(1)} KB), pronta para upload SFTP em servidores remotos.
                      </p>
                    ) : (
                      <p className="text-xs text-zinc-400">
                        Salve o repositório e receita desta stack dentro do HD da Quimera para aplicar em servidores mesmo sem acesso externo.
                      </p>
                    )}
                  </div>

                  {getVaultItem(selectedStack.id) ? (
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent('chimera:navigate', { detail: { tab: 'vault' } }))}
                      className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 shrink-0"
                    >
                      <UploadCloud className="w-4 h-4" /> Enviar do Cofre / Abrir HD
                    </button>
                  ) : (
                    <button
                      disabled={downloadingItemId === selectedStack.id}
                      onClick={async () => {
                        try {
                          const saved = await downloadToVault({
                            itemId: selectedStack.id,
                            itemName: selectedStack.name,
                            sector: 'stacks',
                            downloadUrl: selectedStack.downloadUrl,
                            repoUrl: selectedStack.githubUrl,
                            installCommand: selectedStack.commands?.[0]?.cmd,
                            technologies: selectedStack.technologies,
                          });
                          showToast('Salvo no Cofre Quimera', `${saved.itemName} armazenado em ${saved.relativePath}`, 'success');
                        } catch (err: any) {
                          showToast('Erro no Download', err?.message || 'Não foi possível salvar no cofre.', 'error');
                        }
                      }}
                      className="px-4 py-2.5 bg-blue-500 hover:bg-blue-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                    >
                      {downloadingItemId === selectedStack.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <PackageCheck className="w-4 h-4" />}
                      {downloadingItemId === selectedStack.id ? 'Baixando...' : 'Baixar p/ Cofre Local'}
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Hardware Simulator */}
              <div className="space-y-8">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 sticky top-24">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
                    <Gauge className="w-4 h-4" /> Simulador de Hardware
                  </div>

                  <div className="space-y-4">
                    <p className="text-zinc-500 text-xs leading-relaxed">
                      Estimativa de performance da stack baseada no nível do hardware (Local Server ou VPS).
                    </p>

                    <div className="flex p-1 bg-black rounded-xl border border-zinc-800">
                      {(['low', 'mid', 'high'] as const).map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setHardwareTier(tier)}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                            hardwareTier === tier ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-6 pt-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                          {hardwareTier === 'low' ? <Monitor className="w-6 h-6 text-zinc-500" /> :
                           hardwareTier === 'mid' ? <Server className="w-6 h-6 text-emerald-500" /> :
                           <Cpu className="w-6 h-6 text-emerald-400 animate-pulse" />}
                        </div>
                        <div>
                          <div className="text-xs font-black uppercase tracking-widest text-zinc-500">
                            {hardwareTier === 'low' ? 'Low-End (Pi 4 / 2GB VPS)' :
                             hardwareTier === 'mid' ? 'Mid-End (Pi 5 / 8GB+ / Single GPU)' :
                             'Hi-End (Xeon / 32GB+ / Multi-GPU)'}
                          </div>
                          <div className="text-sm font-bold text-zinc-100 mt-1">
                            {selectedStack.performance[hardwareTier]}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                          <span>Capacidade / Carga</span>
                          <span className="text-emerald-500">
                            {hardwareTier === 'low' ? '30%' : hardwareTier === 'mid' ? '75%' : '100%'}
                          </span>
                        </div>
                        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={false}
                            animate={{ width: hardwareTier === 'low' ? '30%' : hardwareTier === 'mid' ? '75%' : '100%' }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedStack.terminalInfo && (
                    <div className="pt-4 border-t border-zinc-800 space-y-2">
                      <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Diagnóstico Terminal</div>
                      <p className="text-[11px] text-zinc-400 font-mono leading-relaxed">{selectedStack.terminalInfo}</p>
                    </div>
                  )}

                  <div className="pt-6 border-t border-zinc-800">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">
                      <TerminalIcon className="w-3 h-3" /> Acesso Remoto
                    </div>
                    <p className="text-[10px] text-zinc-500 mb-4">
                      Utilize o terminal SSH/FTP integrado para gerenciar sua stack diretamente no servidor.
                    </p>
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent('terminal:open'))}
                      className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Abrir Terminal SSH/FTP
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
