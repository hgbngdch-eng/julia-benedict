import React, { useState, useMemo } from 'react';
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Terminal,
  Table as TableIcon,
  LayoutGrid,
  ChevronDown,
  ChevronUp,
  Cpu,
  HardDrive,
  Eye,
  MessageSquare,
  Brain,
  Code2,
  Wrench,
  Globe,
  ShieldOff,
  RotateCcw,
  Volume2,
  Layers,
  Image as ImageIcon,
  Film,
  Music,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UNCENSORED_MODELS,
  INFERENCE_ENGINE_NOTES,
  UNCENSORED_CREATOR_HUBS,
  UncensoredCategory,
  RemovalMethod,
  HybridRamTier,
  UncensoredModel
} from '../uncensoredModelsData';
import { ModelDetailView } from './ModelDetailView';
import { buildUncensoredModelProfile } from '../lib/modelProfile';

interface UncensoredModelsSectionProps {
  onSelectEngineRunner?: (engineName: string) => void;
}

const CATEGORIES: Array<'all' | UncensoredCategory> = [
  'all',
  'Multimodal / Visão',
  'Somente Chat',
  'Raciocínio / Thinking',
  'Código & Agentes',
  'Roleplay & Criativo',
  'Compacto / Edge',
  'Imagem / Vídeo / Áudio'
];

const REMOVAL_METHODS: Array<{ id: 'all' | RemovalMethod; label: string }> = [
  { id: 'all', label: 'Todos métodos' },
  { id: 'abliterated', label: 'Abliterated' },
  { id: 'heretic', label: 'Heretic' },
  { id: 'finetune-uncensored', label: 'Fine-tune sem censura' },
  { id: 'steerable-minimal', label: 'Alinhamento mínimo' }
];

const VRAM_BUCKETS: Array<{ id: 'all' | '8' | '16' | '24' | 'hybrid'; label: string }> = [
  { id: 'all', label: 'Qualquer VRAM' },
  { id: '8', label: 'Até 8 GB' },
  { id: '16', label: 'Até 16 GB' },
  { id: '24', label: 'Até 24 GB' },
  { id: 'hybrid', label: 'Ideal VRAM + RAM (MoE)' }
];

const ENGINE_FILTERS = [
  'all',
  'Ollama',
  'llama.cpp',
  'ik_llama.cpp',
  'KTransformers',
  'ExLlamaV3 / TabbyAPI',
  'ExLlamaV2 / TabbyAPI',
  'Aphrodite Engine',
  'LM Studio',
  'Jan',
  'KoboldCPP',
  'Lemonade',
  'RamaLama',
  'Docker Model Runner',
  'AirLLM',
  'vLLM',
  'SGLang',
  'MLX',
  'ComfyUI / Diffusers'
];

function getHybridTextClass(tier: HybridRamTier): string {
  switch (tier) {
    case 'ideal':
      return 'text-emerald-400';
    case 'good':
      return 'text-amber-400';
    case 'not-needed':
      return 'text-zinc-300';
    default:
      return 'text-zinc-400';
  }
}

export const UncensoredModelsSection: React.FC<UncensoredModelsSectionProps> = ({
  onSelectEngineRunner
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | UncensoredCategory>('all');
  const [modalityFilter, setModalityFilter] = useState<'all' | 'multimodal' | 'chat' | 'media'>('all');
  const [methodFilter, setMethodFilter] = useState<'all' | RemovalMethod>('all');
  const [vramFilter, setVramFilter] = useState<'all' | '8' | '16' | '24' | 'hybrid'>('all');
  const [engineFilter, setEngineFilter] = useState<string>('all');
  const [capFilter, setCapFilter] = useState<'all' | 'vision' | 'reasoning' | 'coding' | 'tools' | 'media'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(UNCENSORED_MODELS[0].id);
  const [selectedModel, setSelectedModel] = useState<UncensoredModel | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredModels = useMemo(() => {
    const q = search.trim().toLowerCase();
    return UNCENSORED_MODELS.filter((m) => {
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.baseModel.toLowerCase().includes(q) ||
        m.publisher.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.architecture.toLowerCase().includes(q) ||
        m.compatibleEngines.some((e) => e.toLowerCase().includes(q)) ||
        m.bestFor.some((b) => b.toLowerCase().includes(q)) ||
        (m.ollamaCommand && m.ollamaCommand.toLowerCase().includes(q));

      const matchesCategory = categoryFilter === 'all' || m.category === categoryFilter;
      const matchesModality =
        modalityFilter === 'all' ||
        (modalityFilter === 'media'
          ? m.category === 'Imagem / Vídeo / Áudio'
          : modalityFilter === 'multimodal'
          ? m.isMultimodal && m.category !== 'Imagem / Vídeo / Áudio'
          : !m.isMultimodal);
      const matchesMethod = methodFilter === 'all' || m.removalMethod === methodFilter;
      const matchesVram =
        vramFilter === 'all' ||
        (vramFilter === 'hybrid'
          ? m.vramRamHybrid.tier === 'ideal'
          : m.minVramGb <= Number(vramFilter));
      const matchesEngine =
        engineFilter === 'all' || m.compatibleEngines.includes(engineFilter);
      const matchesCap =
        capFilter === 'all' ||
        (capFilter === 'vision' && m.capabilities.vision) ||
        (capFilter === 'reasoning' && m.capabilities.reasoning) ||
        (capFilter === 'coding' && m.capabilities.coding) ||
        (capFilter === 'tools' && m.capabilities.toolCalling) ||
        (capFilter === 'media' && Boolean(m.capabilities.imageGen || m.capabilities.videoGen || m.capabilities.audioGen));

      return (
        matchesSearch &&
        matchesCategory &&
        matchesModality &&
        matchesMethod &&
        matchesVram &&
        matchesEngine &&
        matchesCap
      );
    });
  }, [search, categoryFilter, modalityFilter, methodFilter, vramFilter, engineFilter, capFilter]);

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'all' ||
    modalityFilter !== 'all' ||
    methodFilter !== 'all' ||
    vramFilter !== 'all' ||
    engineFilter !== 'all' ||
    capFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setModalityFilter('all');
    setMethodFilter('all');
    setVramFilter('all');
    setEngineFilter('all');
    setCapFilter('all');
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const counts = useMemo(() => {
    const mediaGen = UNCENSORED_MODELS.filter((m) => m.category === 'Imagem / Vídeo / Áudio').length;
    const multimodal = UNCENSORED_MODELS.filter(
      (m) => m.isMultimodal && m.category !== 'Imagem / Vídeo / Áudio'
    ).length;
    const chatOnly = UNCENSORED_MODELS.length - multimodal - mediaGen;
    const moeHybrid = UNCENSORED_MODELS.filter((m) => m.vramRamHybrid.tier === 'ideal').length;
    return {
      total: UNCENSORED_MODELS.length,
      multimodal,
      chatOnly,
      moeHybrid,
      mediaGen
    };
  }, []);

  const renderCapabilityList = (m: UncensoredModel) => {
    const items: Array<{ label: string; active: boolean }> = [
      { label: 'Linguagem natural', active: m.capabilities.naturalLanguage },
      { label: 'PT-BR / Multilíngue', active: m.capabilities.multilingualPtBr },
      { label: 'Visão', active: m.capabilities.vision },
      { label: 'Geração de imagem', active: Boolean(m.capabilities.imageGen) },
      { label: 'Geração de vídeo', active: Boolean(m.capabilities.videoGen) },
      { label: 'Áudio / TTS / Música', active: Boolean(m.capabilities.audioGen) },
      { label: 'Áudio / Vídeo', active: Boolean(m.capabilities.audioVideo && !m.capabilities.videoGen && !m.capabilities.audioGen) },
      { label: 'Raciocínio', active: m.capabilities.reasoning },
      { label: 'Código', active: m.capabilities.coding },
      { label: 'Tool Calling', active: m.capabilities.toolCalling },
      { label: 'Contexto longo', active: m.capabilities.longContext }
    ];
    return items.filter((i) => i.active);
  };

  return (
    <div className="space-y-8">
      {/* Header Summary */}
      <section className="border-b border-zinc-800 pb-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <ShieldOff className="w-4 h-4 text-emerald-500" />
              <span>Catálogo técnico local</span>
              <span aria-hidden="true">·</span>
              <span>Atualizado Dezembro 2026</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 text-balance">
              Modelos sem censura e sem recusa
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl">
              Comparativo completo das melhores opções <span className="text-zinc-200">abliterated</span>,{' '}
              <span className="text-zinc-200">heretic</span>, <span className="text-zinc-200">OBLITERATED</span>, modelos ternários/1-bit e mídia local (Ornith, Bonsai, Falcon-Edge, GLM, LFM, Kimi-K2, Phi-4, Granite, TheDrummer, HiDream, FramePack, Kokoro, Orpheus, Dia), com página interna completa, RAM/VRAM em uso, estimativas de hardware e stacks prontas.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-900 rounded-xl shrink-0 self-start lg:self-end">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                viewMode === 'table'
                  ? 'bg-emerald-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" /> Tabela
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                viewMode === 'cards'
                  ? 'bg-emerald-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Cartões
            </button>
          </div>
        </div>

        {/* Clean Key Figures Strip (Unboxed, hairline divided) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-zinc-900 tabular-nums">
          <div>
            <div className="text-2xl font-bold text-zinc-100">{counts.total}</div>
            <div className="text-xs text-zinc-500 mt-0.5">Modelos catalogados</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-zinc-100">
              {counts.multimodal} <span className="text-sm font-normal text-zinc-500">/ {counts.chatOnly}</span>
            </div>
            <div className="text-xs text-zinc-500 mt-0.5">Multimodais / somente chat</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-400">{counts.moeHybrid}</div>
            <div className="text-xs text-zinc-500 mt-0.5">Ideais em VRAM + RAM (MoE)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-zinc-100">{counts.mediaGen}</div>
            <div className="text-xs text-zinc-500 mt-0.5">Imagem / Vídeo / Áudio</div>
          </div>
        </div>
      </section>

      {/* Filters Toolbar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar modelo, criador, motor ou comando (ex: Bonsai, Falcon-Edge, Ornith, GLM, LFM, FramePack, EXL3)..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/60 focus-visible:ring-1 focus-visible:ring-emerald-500/40 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              aria-label="Filtrar por método de remoção"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value as 'all' | RemovalMethod)}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/60"
            >
              {REMOVAL_METHODS.map((rm) => (
                <option key={rm.id} value={rm.id}>
                  {rm.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por VRAM"
              value={vramFilter}
              onChange={(e) => setVramFilter(e.target.value as 'all' | '8' | '16' | '24' | 'hybrid')}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/60"
            >
              {VRAM_BUCKETS.map((vb) => (
                <option key={vb.id} value={vb.id}>
                  {vb.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por motor de inferência"
              value={engineFilter}
              onChange={(e) => setEngineFilter(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/60"
            >
              <option value="all">Todos motores</option>
              {ENGINE_FILTERS.filter((e) => e !== 'all').map((eng) => (
                <option key={eng} value={eng}>
                  {eng}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category segmented buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar max-w-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors ${
                  categoryFilter === cat
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : 'bg-zinc-900/70 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80'
                }`}
              >
                {cat === 'all' ? 'Todas categorias' : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 p-1 bg-zinc-900/80 rounded-lg">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'multimodal', label: 'Multimodal' },
                { id: 'chat', label: 'Somente chat' },
                { id: 'media', label: 'Imagem/Vídeo/Áudio' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setModalityFilter(opt.id as 'all' | 'multimodal' | 'chat' | 'media')}
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap shrink-0 transition-colors ${
                    modalityFilter === opt.id
                      ? 'bg-zinc-800 text-zinc-100 font-medium'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-zinc-900/80 rounded-lg">
              {[
                { id: 'all', label: 'Todas capacidades' },
                { id: 'vision', label: 'Visão' },
                { id: 'reasoning', label: 'Raciocínio' },
                { id: 'coding', label: 'Código' },
                { id: 'tools', label: 'Tools' },
                { id: 'media', label: 'Mídia' }
              ].map((cap) => (
                <button
                  key={cap.id}
                  onClick={() => setCapFilter(cap.id as 'all' | 'vision' | 'reasoning' | 'coding' | 'tools' | 'media')}
                  className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap shrink-0 transition-colors ${
                    capFilter === cap.id
                      ? 'bg-zinc-800 text-zinc-100 font-medium'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {cap.label}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:text-emerald-400 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Limpar
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="text-xs text-zinc-500 tabular-nums">
        Exibindo {filteredModels.length} de {UNCENSORED_MODELS.length} modelos
      </div>

      {/* Empty State */}
      {filteredModels.length === 0 ? (
        <div className="py-16 px-6 text-center bg-zinc-950 border border-zinc-800 rounded-2xl space-y-4">
          <p className="text-base font-semibold text-zinc-200">
            Nenhum modelo corresponde aos filtros selecionados
          </p>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Experimente ampliar o limite de VRAM, remover filtros de motor ou buscar outro termo.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs rounded-xl transition-colors"
          >
            Limpar todos os filtros
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* High-Density Comparison Table */
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
                  <th className="py-3.5 px-4 font-semibold min-w-[230px]">Modelo e origem</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[160px]">Categoria e modalidade</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[155px]">VRAM (Q4 / Q8 / BF16)</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[185px]">Modo VRAM + RAM</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[190px]">Capacidades</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[175px]">Motores compatíveis</th>
                  <th className="py-3.5 px-4 font-semibold min-w-[155px] text-right">Acesso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-300">
                {filteredModels.map((m) => {
                  const isExpanded = expandedId === m.id;
                  return (
                    <React.Fragment key={m.id}>
                      <tr
                        onClick={() => setExpandedId(isExpanded ? null : m.id)}
                        className={`hover:bg-zinc-900/50 transition-colors cursor-pointer ${
                          isExpanded ? 'bg-zinc-900/40' : ''
                        }`}
                      >
                        {/* Model + Publisher */}
                        <td className="py-4 px-4 align-top">
                          <div className="font-semibold text-sm text-zinc-100 leading-snug">
                            {m.name}
                          </div>
                          <div className="text-xs text-zinc-500 mt-1">
                            {m.publisher} · {m.releaseDate} · {m.parameters}
                            {m.activeParameters ? ` (${m.activeParameters})` : ''}
                          </div>
                          <div className="text-xs text-emerald-400/90 mt-1">
                            {m.removalMethod === 'abliterated'
                              ? 'Abliterated'
                              : m.removalMethod === 'heretic'
                              ? 'Heretic'
                              : m.removalMethod === 'finetune-uncensored'
                              ? 'Fine-tune sem censura'
                              : 'Alinhamento mínimo'}
                          </div>
                        </td>

                        {/* Category + Modality */}
                        <td className="py-4 px-4 align-top">
                          <div className="font-medium text-zinc-200">{m.category}</div>
                          <div className="text-zinc-500 mt-1 leading-relaxed">
                            {m.category === 'Imagem / Vídeo / Áudio'
                              ? m.modalityLabel
                              : `${m.isMultimodal ? 'Multimodal' : 'Somente chat'}${m.capabilities.vision ? ' · Visão' : ''}${m.capabilities.audioVideo ? ' · Áudio/Vídeo' : ''}${m.mmprojRequired ? ' · requer mmproj' : ''}`}
                          </div>
                        </td>

                        {/* VRAM */}
                        <td className="py-4 px-4 align-top font-mono">
                          <div className="text-zinc-100 font-medium">Q4: {m.vramQ4}</div>
                          <div className="text-zinc-500 mt-1">Q8: {m.vramQ8OrFp8}</div>
                          <div className="text-zinc-600 mt-0.5">BF16: {m.vramBf16}</div>
                        </td>

                        {/* VRAM + RAM Hybrid */}
                        <td className="py-4 px-4 align-top">
                          <div className={`font-medium ${getHybridTextClass(m.vramRamHybrid.tier)}`}>
                            {m.vramRamHybrid.label}
                          </div>
                          {m.vramRamHybrid.recommendedRamGb && (
                            <div className="text-zinc-500 font-mono mt-1">
                              {m.vramRamHybrid.recommendedRamGb}
                            </div>
                          )}
                        </td>

                        {/* Capabilities */}
                        <td className="py-4 px-4 align-top">
                          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 text-zinc-300">
                            {m.capabilities.naturalLanguage && (
                              <span className="inline-flex items-center gap-1" title="Linguagem natural">
                                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                                Texto
                              </span>
                            )}
                            {m.capabilities.vision && (
                              <span className="inline-flex items-center gap-1" title="Visão computacional">
                                <Eye className="w-3.5 h-3.5 text-sky-400" />
                                Visão
                              </span>
                            )}
                            {m.capabilities.imageGen && (
                              <span className="inline-flex items-center gap-1" title="Geração de imagem">
                                <ImageIcon className="w-3.5 h-3.5 text-pink-400" />
                                Imagem
                              </span>
                            )}
                            {m.capabilities.videoGen && (
                              <span className="inline-flex items-center gap-1" title="Geração de vídeo">
                                <Film className="w-3.5 h-3.5 text-amber-400" />
                                Vídeo
                              </span>
                            )}
                            {m.capabilities.audioGen && (
                              <span className="inline-flex items-center gap-1" title="Geração de áudio / TTS / música">
                                <Music className="w-3.5 h-3.5 text-cyan-400" />
                                Áudio/TTS
                              </span>
                            )}
                            {m.capabilities.audioVideo && !m.capabilities.videoGen && !m.capabilities.audioGen && (
                              <span className="inline-flex items-center gap-1" title="Áudio/Vídeo">
                                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                                Áudio/Vídeo
                              </span>
                            )}
                            {m.capabilities.reasoning && (
                              <span className="inline-flex items-center gap-1" title="Raciocínio / Thinking">
                                <Brain className="w-3.5 h-3.5 text-purple-400" />
                                Thinking
                              </span>
                            )}
                            {m.capabilities.coding && (
                              <span className="inline-flex items-center gap-1" title="Programação">
                                <Code2 className="w-3.5 h-3.5 text-zinc-300" />
                                Código
                              </span>
                            )}
                            {m.capabilities.toolCalling && (
                              <span className="inline-flex items-center gap-1" title="Function / Tool Calling">
                                <Wrench className="w-3.5 h-3.5 text-zinc-400" />
                                Tools
                              </span>
                            )}
                            {m.capabilities.multilingualPtBr && (
                              <span className="inline-flex items-center gap-1 text-zinc-400" title="Português e multilíngue">
                                <Globe className="w-3.5 h-3.5 text-zinc-500" />
                                PT-BR
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Compatible Engines */}
                        <td className="py-4 px-4 align-top">
                          <div className="text-zinc-300 leading-relaxed">
                            {m.compatibleEngines.join(' · ')}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 align-top text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedModel(m)}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-zinc-950 border border-emerald-500/30 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                              title="Abrir página interna completa"
                            >
                              Detalhes
                            </button>
                            <a
                              href={m.huggingFaceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                            >
                              HF <ExternalLink className="w-3 h-3 text-zinc-400" />
                            </a>
                            <button
                              onClick={() => setExpandedId(isExpanded ? null : m.id)}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
                              aria-label={isExpanded ? 'Recolher detalhes' : 'Expandir detalhes'}
                            >
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expanded Technical Details */}
                      {isExpanded && (
                        <tr className="bg-zinc-900/25 border-b border-zinc-800">
                          <td colSpan={7} className="px-6 py-5">
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.16 }}
                              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                            >
                              <div className="lg:col-span-7 space-y-4">
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-400 mb-1">
                                    Sobre o modelo e método de remoção
                                  </h4>
                                  <p className="text-sm text-zinc-200 leading-relaxed">{m.description}</p>
                                  <p className="text-xs text-zinc-500 mt-2">
                                    Base: {m.baseModel} · Arquitetura: {m.architecture} · Contexto: {m.contextWindow} · Licença: {m.license}
                                  </p>
                                </div>

                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-400 mb-1">
                                    Estratégia VRAM + RAM ({m.vramRamHybrid.label})
                                  </h4>
                                  <p className="text-xs text-zinc-300 leading-relaxed">
                                    {m.vramRamHybrid.notes}
                                  </p>
                                </div>

                                <div className="text-xs text-zinc-400">
                                  <span className="font-semibold text-zinc-300">Indicado para: </span>
                                  {m.bestFor.join(' · ')}
                                </div>

                                {m.systemPromptTip && (
                                  <div className="text-xs text-zinc-400">
                                    <span className="font-semibold text-zinc-300">Dica de uso: </span>
                                    {m.systemPromptTip}
                                  </div>
                                )}
                              </div>

                              <div className="lg:col-span-5 space-y-3">
                                {m.ollamaCommand && (
                                  <div className="space-y-1">
                                    <div className="text-xs font-semibold text-zinc-400">Comando Ollama</div>
                                    <div className="flex items-center gap-2 bg-black border border-zinc-800 rounded-xl px-3 py-2 font-mono text-xs text-emerald-400">
                                      <Terminal className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
                                      <code className="truncate flex-1 select-all">{m.ollamaCommand}</code>
                                      <button
                                        onClick={() => handleCopy(m.ollamaCommand!, `ol-${m.id}`)}
                                        className="px-2 py-1 text-zinc-300 hover:text-emerald-400 shrink-0 transition-colors"
                                        title="Copiar comando Ollama"
                                      >
                                        {copiedKey === `ol-${m.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {m.llamaCppHint && (
                                  <div className="space-y-1">
                                    <div className="text-xs font-semibold text-zinc-400">
                                      Exemplo llama.cpp {m.isMoE ? '(VRAM + RAM MoE)' : '(multimodal / split)'}
                                    </div>
                                    <div className="flex items-center gap-2 bg-black border border-zinc-800 rounded-xl px-3 py-2 font-mono text-[11px] text-zinc-300">
                                      <code className="break-all flex-1 select-all">{m.llamaCppHint}</code>
                                      <button
                                        onClick={() => handleCopy(m.llamaCppHint!, `lc-${m.id}`)}
                                        className="px-2 py-1 text-zinc-400 hover:text-emerald-400 shrink-0 transition-colors"
                                        title="Copiar comando llama.cpp"
                                      >
                                        {copiedKey === `lc-${m.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                      </button>
                                    </div>
                                  </div>
                                )}

                                <div className="flex flex-wrap gap-2 pt-2">
                                  <button
                                    onClick={() => setSelectedModel(m)}
                                    className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-bold transition-colors"
                                  >
                                    Abrir página completa
                                  </button>
                                  <a
                                    href={m.huggingFaceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-100 inline-flex items-center gap-1.5 transition-colors"
                                  >
                                    Hugging Face <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                                  </a>
                                  {m.quantizedUrl && (
                                    <a
                                      href={m.quantizedUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
                                    >
                                      GGUF / Coleção <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                                    </a>
                                  )}
                                  {m.ollamaUrl && (
                                    <a
                                      href={m.ollamaUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
                                    >
                                      Ollama Library <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                                    </a>
                                  )}
                                  {onSelectEngineRunner && (
                                    <button
                                      onClick={() => onSelectEngineRunner(m.compatibleEngines[0])}
                                      className="px-3.5 py-2 bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-zinc-950 rounded-xl text-xs font-semibold transition-colors"
                                    >
                                      Ver motores de inferência
                                    </button>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Cards View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((m) => (
            <div
              key={m.id}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-zinc-700 transition-colors"
            >
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-zinc-500">
                    {m.publisher} · {m.releaseDate} · {m.category}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 mt-1">{m.name}</h3>
                  <div className="text-xs text-emerald-400 mt-0.5">{m.removalMethodLabel}</div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">{m.description}</p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-zinc-900 text-xs tabular-nums">
                  <div>
                    <div className="text-zinc-500">Parâmetros</div>
                    <div className="font-mono text-zinc-200 mt-0.5">
                      {m.parameters}
                      {m.activeParameters ? ` (${m.activeParameters})` : ''}
                    </div>
                  </div>
                  <div>
                    <div className="text-zinc-500">VRAM Q4</div>
                    <div className="font-mono text-zinc-200 mt-0.5">{m.vramQ4}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Modalidade</div>
                    <div className="text-zinc-200 mt-0.5">
                      {m.category === 'Imagem / Vídeo / Áudio'
                        ? 'Mídia generativa'
                        : m.isMultimodal
                        ? 'Multimodal'
                        : 'Somente chat'}
                    </div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Contexto</div>
                    <div className="font-mono text-zinc-200 mt-0.5">{m.contextWindow}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-900 space-y-1.5 text-xs">
                  <div className="text-zinc-500">VRAM + RAM</div>
                  <div className={`font-medium ${getHybridTextClass(m.vramRamHybrid.tier)}`}>
                    {m.vramRamHybrid.label}
                  </div>
                  {m.vramRamHybrid.recommendedRamGb && (
                    <div className="text-zinc-500 font-mono">{m.vramRamHybrid.recommendedRamGb}</div>
                  )}
                </div>

                <div className="pt-3 border-t border-zinc-900 space-y-1.5 text-xs">
                  <div className="text-zinc-500">Capacidades</div>
                  <div className="text-zinc-300 leading-relaxed">
                    {renderCapabilityList(m).map((c) => c.label).join(' · ')}
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-900 space-y-1.5 text-xs">
                  <div className="text-zinc-500">Motores compatíveis</div>
                  <div className="text-zinc-300 leading-relaxed">{m.compatibleEngines.join(' · ')}</div>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-zinc-900">
                {m.ollamaCommand && (
                  <div className="flex items-center gap-2 bg-black border border-zinc-800 rounded-xl px-3 py-2 font-mono text-[11px] text-emerald-400">
                    <code className="truncate flex-1 select-all">{m.ollamaCommand}</code>
                    <button
                      onClick={() => handleCopy(m.ollamaCommand!, `card-${m.id}`)}
                      className="text-zinc-400 hover:text-emerald-400 shrink-0 transition-colors"
                      title="Copiar comando Ollama"
                    >
                      {copiedKey === `card-${m.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedModel(m)}
                    className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 rounded-xl text-xs font-bold text-zinc-950 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Página completa
                  </button>
                  <a
                    href={m.huggingFaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-100 inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    HF <ExternalLink className="w-3 h-3 text-zinc-400" />
                  </a>
                  {m.ollamaUrl && (
                    <a
                      href={m.ollamaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-zinc-200 inline-flex items-center justify-center gap-1 transition-colors"
                    >
                      Ollama
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inference Engines Reference for Hybrid VRAM+RAM */}
      <section className="pt-8 border-t border-zinc-900 space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-500" />
            Motores recomendados e estratégia VRAM + RAM
          </h3>
          <p className="text-xs text-zinc-500 max-w-2xl">
            Modelos MoE (como Qwen3.5-35B-A3B, Gemma 4 26B-A4B e Qwen3-235B-A22B) ativam poucos parâmetros por token, permitindo manter atenção e KV Cache na VRAM enquanto especialistas rodam em RAM DDR4/DDR5.
          </p>
        </div>

        <div className="overflow-x-auto bg-zinc-950 border border-zinc-800 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
                <th className="py-3 px-4 font-semibold">Motor</th>
                <th className="py-3 px-4 font-semibold">Melhor cenário</th>
                <th className="py-3 px-4 font-semibold">Suporte VRAM + RAM</th>
                <th className="py-3 px-4 font-semibold">Observação prática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900 text-zinc-300">
              {INFERENCE_ENGINE_NOTES.map((eng) => (
                <tr key={eng.name} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-zinc-100 whitespace-nowrap">{eng.name}</td>
                  <td className="py-3 px-4 text-zinc-300">{eng.bestFor}</td>
                  <td className="py-3 px-4 font-mono text-emerald-400/90">{eng.hybridSupport}</td>
                  <td className="py-3 px-4 text-zinc-400 leading-relaxed">{eng.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-zinc-500 leading-relaxed pt-2">
          Nota: Modelos sem recusa removem travas comportamentais para uso legítimo local (pesquisa, escrita criativa, segurança defensiva autorizada e privacidade offline). A responsabilidade pelo uso ético e legal permanece integralmente com o operador.
        </p>
      </section>

      {/* Verified Creator Hubs */}
      <section className="pt-8 border-t border-zinc-900 space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-500" />
            Principais hubs e criadores comunitários
          </h3>
          <p className="text-xs text-zinc-500 max-w-2xl">
            Perfis oficiais verificados para acompanhar novos lançamentos abliterated, heretic, roleplay e quantizações GGUF / EXL3.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {UNCENSORED_CREATOR_HUBS.map((hub) => (
            <div
              key={hub.name}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-zinc-700 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="font-semibold text-sm text-zinc-100">{hub.name}</div>
                <div className="text-xs text-emerald-400/90 leading-snug">{hub.specialty}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{hub.description}</p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-900">
                <a
                  href={hub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-zinc-200 hover:text-emerald-400 inline-flex items-center gap-1 transition-colors"
                >
                  Acessar <ExternalLink className="w-3 h-3" />
                </a>
                {hub.secondaryUrl && (
                  <a
                    href={hub.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-zinc-400 hover:text-emerald-400 inline-flex items-center gap-1 transition-colors"
                  >
                    · {hub.secondaryLabel || 'Link'} <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedModel && (
          <ModelDetailView
            profile={buildUncensoredModelProfile(selectedModel)}
            onBack={() => setSelectedModel(null)}
            onSelectEngineRunner={
              onSelectEngineRunner
                ? (eng) => {
                    setSelectedModel(null);
                    onSelectEngineRunner(eng);
                  }
                : undefined
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
};
