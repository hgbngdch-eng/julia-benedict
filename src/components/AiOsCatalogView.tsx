import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import { AI_OS_META, AiOsSubCategory } from '../aiOsData';
import { getOsDeliveryTier } from '../osDeliveryTier';
import {
  OsDeliveryTierFilter,
  OsTierFilterKey,
  buildOsTierBadgeMap,
} from './OsDeliveryTierFilter';
import { PlatformTable } from './PlatformTable';
import { Sparkles, Monitor, Server, Bot, LayoutGrid, Zap, ShieldAlert, ChevronDown } from 'lucide-react';

type AiOsFilterKey = 'all' | AiOsSubCategory;

interface AiOsCategoryMeta {
  key: AiOsFilterKey;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  accentClass: string;
}

const AI_OS_CATEGORIES: AiOsCategoryMeta[] = [
  {
    key: 'all',
    label: 'Todos',
    description: 'Catálogo separado dos sistemas puros de servidor: reúne workstations preparadas para IA (drivers, CUDA/ROCm, Flash/SageAttention), servidores/edge de IA e sistemas operacionais agênticos.',
    icon: LayoutGrid,
    accentClass: 'text-emerald-400',
  },
  {
    key: 'workstation',
    label: 'Workstations IA',
    description: 'Desktops e estações de trabalho preparados para GPUs NVIDIA/AMD, drivers proprietários, PyTorch, Ollama, ComfyUI, FlashAttention e SageAttention (em GPUs NVIDIA SM80+).',
    icon: Monitor,
    accentClass: 'text-emerald-400',
  },
  {
    key: 'infra',
    label: 'Infraestrutura IA',
    description: 'Sistemas operacionais corporativos, datacenter e edge AI voltados a clusters multi-GPU, serving vLLM/TensorRT-LLM e robótica (DGX OS, DGX Spark OS, JetPack L4T, RHEL AI, SUSE AI).',
    icon: Server,
    accentClass: 'text-lime-400',
  },
  {
    key: 'agentic',
    label: 'Sistemas Agênticos',
    description: 'SOs e kernels projetados especificamente para executar, observar, isolar e orquestrar agentes autônomos de código e ferramentas MCP (AgentUX, AIOS, Omarchy, Alibaba Cloud Linux 4 Agentic).',
    icon: Bot,
    accentClass: 'text-cyan-400',
  },
];

interface AiOsCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const AiOsCatalogView: React.FC<AiOsCatalogViewProps> = ({ platforms, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<AiOsFilterKey>('all');
  const [selectedTier, setSelectedTier] = useState<OsTierFilterKey>('all');
  const [showAttentionRef, setShowAttentionRef] = useState(true);

  const counts = useMemo(() => {
    const map: Record<AiOsFilterKey, number> = {
      all: platforms.length,
      workstation: 0,
      infra: 0,
      agentic: 0,
    };
    for (const p of platforms) {
      const cat = AI_OS_META[p.id]?.category;
      if (cat) map[cat] += 1;
    }
    return map;
  }, [platforms]);

  const activeMeta = AI_OS_CATEGORIES.find((c) => c.key === selectedCategory) || AI_OS_CATEGORIES[0];

  const categoryPlatforms = useMemo(() => {
    if (selectedCategory === 'all') return platforms;
    return platforms.filter((p) => AI_OS_META[p.id]?.category === selectedCategory);
  }, [platforms, selectedCategory]);

  const filteredPlatforms = useMemo(() => {
    if (selectedTier === 'all') return categoryPlatforms;
    return categoryPlatforms.filter((p) => getOsDeliveryTier(p.id)?.tier === selectedTier);
  }, [categoryPlatforms, selectedTier]);

  const metaLabelMap = useMemo(() => buildOsTierBadgeMap(platforms), [platforms]);

  const ActiveIcon = activeMeta.icon;

  return (
    <div className="space-y-6">
      {/* Divided category filter strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {AI_OS_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;
            const activeColors =
              cat.key === 'agentic'
                ? 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                : cat.key === 'infra'
                  ? 'bg-lime-500 text-zinc-950 border-lime-400 shadow-lg shadow-lime-500/20'
                  : 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20';

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setSelectedTier('all');
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  isActive
                    ? activeColors
                    : 'bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-black/15 text-zinc-900' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {counts[cat.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-start gap-2.5 pt-2 border-t border-zinc-800/70">
          <ActiveIcon className={`w-4 h-4 mt-0.5 shrink-0 ${activeMeta.accentClass}`} />
          <p className="text-xs text-zinc-400 leading-relaxed">
            <span className="font-bold text-zinc-200">{activeMeta.label}:</span> {activeMeta.description}
          </p>
        </div>

        <OsDeliveryTierFilter
          platforms={categoryPlatforms}
          selectedTier={selectedTier}
          onChange={setSelectedTier}
          contextHint="Procurando um SO de servidor 100% puro para instalar IA do zero (Debian, Ubuntu Server, Arch LTS)? Use a aba Sistemas OS → Puro / Base."
        />
      </div>

      {/* Compact factual FlashAttention & SageAttention compatibility strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAttentionRef((prev) => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-zinc-900/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-bold text-zinc-200">
              Referência Técnica: Drivers, FlashAttention &amp; SageAttention
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-zinc-500 transition-transform ${showAttentionRef ? 'rotate-180' : ''}`}
          />
        </button>

        {showAttentionRef && (
          <div className="px-4 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-zinc-800/70">
            <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>FlashAttention (v2 / v3)</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Linux com PyTorch 2.x, <span className="text-zinc-200 font-mono">ninja</span> e toolchain C++/CUDA (<span className="text-zinc-200 font-mono">nvcc</span>).{' '}
                <strong className="text-zinc-200">NVIDIA:</strong> CUDA 12.0+ (12.8/13.x em Hopper/Blackwell), Compute Capability 8.0+ (SM80+ para FA-2; SM90/Blackwell FP8/NVFP4 para FA-3).{' '}
                <strong className="text-zinc-200">AMD:</strong> ROCm 6.0+ via Composable Kernel (MI200/MI250X, MI300X) ou Triton.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>SageAttention (v2 / v3) — Limite de Hardware</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Linux com Python 3.9–3.12+, PyTorch ≥ 2.3.0 e Triton ≥ 3.0.0.{' '}
                <strong className="text-amber-200">Somente NVIDIA CUDA Compute Capability 8.0+</strong> (Ampere, Ada, Hopper e Blackwell: RTX 30xx/40xx/50xx, A100, H100; v3 adiciona NVFP4 em Blackwell).{' '}
                <strong className="text-zinc-200">Não suportado</strong> em AMD ROCm, Apple Silicon (MPS), Intel XPU ou CPU.
              </p>
            </div>
          </div>
        )}
      </div>

      <PlatformTable
        platforms={filteredPlatforms}
        onSelect={onSelect}
        metaLabelMap={metaLabelMap}
      />
    </div>
  );
};
