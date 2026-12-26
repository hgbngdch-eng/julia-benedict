import React, { useState, useMemo, useEffect } from 'react';
import { CPUS, RAM_TYPES, STORAGE_TYPES } from '../hardwareData';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { AGENT_PLATFORMS } from '../agentsData';
import { parseHardwareString, calculateCompatibility } from '../lib/utils';
import {
  Cpu,
  HardDrive,
  MemoryStick,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Bot,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from './Toast';

interface HardwareSimulatorProps {
  initialPlatformId?: string | null;
  hidePlatformSelector?: boolean;
  isLLM?: boolean;
}

const GPU_VRAM_OPTIONS = [
  { id: 'none', label: 'Sem GPU (Somente CPU)', vramGb: 0, bandwidth: 'RAM Sistema' },
  { id: '8gb', label: 'RTX 3060/4060 / 8GB VRAM', vramGb: 8, bandwidth: '272–360 GB/s' },
  { id: '12gb', label: 'RTX 3060 12GB / 4070 12GB', vramGb: 12, bandwidth: '360–504 GB/s' },
  { id: '16gb', label: 'RTX 4060 Ti / 4080 / RX 7800XT 16GB', vramGb: 16, bandwidth: '500–716 GB/s' },
  { id: '24gb', label: 'RTX 3090 / RTX 4090 (24GB VRAM)', vramGb: 24, bandwidth: '936–1008 GB/s' },
  { id: '48gb', label: '2x RTX 3090/4090 / RTX A6000 (48GB)', vramGb: 48, bandwidth: 'Multi-GPU' },
  { id: '80gb', label: 'NVIDIA A100 / H100 (80GB VRAM)', vramGb: 80, bandwidth: '2000–3350 GB/s' },
  { id: '128gb-mac', label: 'Apple Silicon Ultra / Unified (128GB)', vramGb: 96, bandwidth: '800 GB/s Unified' },
];

const HW_PRESETS = [
  { label: 'Pi 5 / Mini VPS', cpuId: 'pi-5', ram: 8, ramTypeId: 'ddr4-2400', storage: 128, stTypeId: 'ssd-nvme-gen3', gpuId: 'none' },
  { label: 'Homelab Prosumer', cpuId: 'i5-13600k', ram: 32, ramTypeId: 'ddr4-3200', storage: 1000, stTypeId: 'ssd-nvme-gen4', gpuId: '12gb' },
  { label: 'AI RTX 4090 Node', cpuId: 'r9-7950x', ram: 64, ramTypeId: 'ddr5-6000', storage: 2000, stTypeId: 'ssd-nvme-gen4', gpuId: '24gb' },
  { label: 'Enterprise EPYC', cpuId: 'epyc-7763', ram: 256, ramTypeId: 'ddr4-2666-ecc', storage: 4000, stTypeId: 'ssd-nvme-gen4', gpuId: '80gb' },
];

export function HardwareSimulator({ initialPlatformId, hidePlatformSelector = false, isLLM: propIsLLM = false }: HardwareSimulatorProps) {
  const [selectedPlatformId, setSelectedPlatformId] = useState<string | null>(initialPlatformId || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [catalogMode, setCatalogMode] = useState<'infra' | 'ai'>(propIsLLM ? 'ai' : 'infra');

  const allPlatforms = useMemo(() => [
    ...PLATFORMS,
    ...WHITE_LABEL_PLATFORMS,
    ...LLM_PLATFORMS,
    ...STACK_PLATFORMS,
    ...VIRTUALIZATION_PLATFORMS,
    ...DISTRO_PLATFORMS,
    ...AI_OS_PLATFORMS,
    ...APP_HOSTS_PLATFORMS,
    ...AGENT_PLATFORMS
  ], []);

  const selectedPlatform = useMemo(() =>
    allPlatforms.find(p => p.id === selectedPlatformId),
    [allPlatforms, selectedPlatformId]
  );

  const isLLM = useMemo(() => {
    if (!selectedPlatform) return propIsLLM || catalogMode === 'ai';
    return (
      LLM_PLATFORMS.some(p => p.id === selectedPlatform.id) ||
      AI_OS_PLATFORMS.some(p => p.id === selectedPlatform.id) ||
      AGENT_PLATFORMS.some(p => p.id === selectedPlatform.id)
    );
  }, [selectedPlatform, propIsLLM, catalogMode]);

  const availableCpus = useMemo(() => {
    if (!isLLM) return CPUS;
    return CPUS.filter(cpu => cpu.supportsInference);
  }, [isLLM]);

  const filteredPlatforms = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return allPlatforms.filter(p => {
      const isAiItem =
        LLM_PLATFORMS.some(lp => lp.id === p.id) ||
        AI_OS_PLATFORMS.some(ap => ap.id === p.id) ||
        AGENT_PLATFORMS.some(ag => ag.id === p.id);
      const matchesMode = catalogMode === 'ai' ? isAiItem : !isAiItem;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q);
      return matchesMode && matchesSearch;
    });
  }, [allPlatforms, catalogMode, searchTerm]);

  const { showToast } = useToast();

  const [selectedCpuId, setSelectedCpuId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_cpu') || availableCpus[0].id;
    } catch {
      return availableCpus[0].id;
    }
  });
  const [ramCapacity, setRamCapacity] = useState(() => {
    try {
      const saved = localStorage.getItem('chimera_hw_ram_cap');
      return saved ? parseInt(saved) : 16;
    } catch {
      return 16;
    }
  });
  const [selectedRamTypeId, setSelectedRamTypeId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_ram_type') || RAM_TYPES[5].id;
    } catch {
      return RAM_TYPES[5].id;
    }
  });
  const [storageCapacity, setStorageCapacity] = useState(() => {
    try {
      const saved = localStorage.getItem('chimera_hw_st_cap');
      return saved ? parseInt(saved) : 512;
    } catch {
      return 512;
    }
  });
  const [selectedStorageTypeId, setSelectedStorageTypeId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_st_type') || STORAGE_TYPES[2].id;
    } catch {
      return STORAGE_TYPES[2].id;
    }
  });
  const [selectedGpuId, setSelectedGpuId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_gpu') || '12gb';
    } catch {
      return '12gb';
    }
  });

  const applyPreset = (preset: typeof HW_PRESETS[number]) => {
    setSelectedCpuId(preset.cpuId);
    setRamCapacity(preset.ram);
    setSelectedRamTypeId(preset.ramTypeId);
    setStorageCapacity(preset.storage);
    setSelectedStorageTypeId(preset.stTypeId);
    setSelectedGpuId(preset.gpuId);
  };

  const handleSaveHardware = () => {
    try {
      localStorage.setItem('chimera_hw_cpu', selectedCpuId);
      localStorage.setItem('chimera_hw_ram_cap', ramCapacity.toString());
      localStorage.setItem('chimera_hw_ram_type', selectedRamTypeId);
      localStorage.setItem('chimera_hw_st_cap', storageCapacity.toString());
      localStorage.setItem('chimera_hw_st_type', selectedStorageTypeId);
      localStorage.setItem('chimera_hw_gpu', selectedGpuId);
      showToast(
        'Perfil de Hardware Salvo',
        'Suas especificações de CPU, RAM, Disco e GPU foram salvas localmente.',
        'success'
      );
    } catch {
      showToast('Erro ao Salvar', 'Não foi possível salvar o perfil de hardware.', 'error');
    }
  };

  useEffect(() => {
    if (!availableCpus.find(c => c.id === selectedCpuId)) {
      setSelectedCpuId(availableCpus[0].id);
    }
  }, [availableCpus, selectedCpuId]);

  useEffect(() => {
    if (initialPlatformId) {
      setSelectedPlatformId(initialPlatformId);
    }
  }, [initialPlatformId]);

  const userCpu = useMemo(() =>
    availableCpus.find(c => c.id === selectedCpuId) || availableCpus[0],
    [availableCpus, selectedCpuId]
  );
  const userRamType = RAM_TYPES.find(r => r.id === selectedRamTypeId) || RAM_TYPES[2];
  const userStorageType = STORAGE_TYPES.find(s => s.id === selectedStorageTypeId) || STORAGE_TYPES[2];
  const userGpu = GPU_VRAM_OPTIONS.find(g => g.id === selectedGpuId) || GPU_VRAM_OPTIONS[0];

  // LLM VRAM/Quantization estimator
  const llmCapacityEstimate = useMemo(() => {
    const usableVram = Math.max(0, userGpu.vramGb - 1.5); // reserve KV cache/display overhead
    const totalPool = usableVram > 0 ? usableVram + ramCapacity * 0.45 : ramCapacity * 0.7;
    const maxParamsQ4FullGpu = usableVram > 0 ? Math.floor(usableVram / 0.65) : 0;
    const maxParamsHybrid = Math.floor(totalPool / 0.65);
    const maxParamsQ8Gpu = usableVram > 0 ? Math.floor(usableVram / 1.15) : 0;
    return { maxParamsQ4FullGpu, maxParamsHybrid, maxParamsQ8Gpu };
  }, [userGpu, ramCapacity]);

  const simulationResult = useMemo(() => {
    if (!selectedPlatform) return null;

    const min = parseHardwareString(selectedPlatform.hardwareMin);
    const rec = parseHardwareString(selectedPlatform.hardwareRec);

    const userSpecs = {
      cpuScore: userCpu.performanceScore,
      cpuCores: userCpu.cores,
      ram: ramCapacity,
      ramSpeed: userRamType.speed,
      storage: storageCapacity,
      storageType: userStorageType.type,
      isServerCpu: userCpu.isServer,
      isEccRam: userRamType.isECC,
      cpuArchitecture: userCpu.architecture
    };

    let score = calculateCompatibility(userSpecs, min, rec);
    if (isLLM && userGpu.vramGb >= 16) {
      score = Math.min(100, score + 10);
    }

    return {
      score,
      min,
      rec,
      status: score >= 80 ? 'Perfect' : score >= 50 ? 'Good' : score >= 30 ? 'Warning' : 'Critical'
    };
  }, [selectedPlatform, userCpu, ramCapacity, userRamType, storageCapacity, userStorageType, isLLM, userGpu]);

  return (
    <div className={`grid grid-cols-1 ${hidePlatformSelector ? '' : 'lg:grid-cols-12'} gap-8`}>
      {/* Hardware Configurator */}
      <div className={`${hidePlatformSelector ? '' : 'lg:col-span-5'} space-y-5 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800`}>
        <div className="flex items-center gap-2">
          <Cpu className="text-emerald-500 w-5 h-5" />
          <h3 className="font-bold text-lg">Configure Seu Hardware</h3>
          <div className="flex gap-1.5 ml-auto">
            {userCpu.isServer && (
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[9px] font-black uppercase tracking-widest rounded border border-blue-500/30">Server</span>
            )}
            {userRamType.isECC && (
              <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[9px] font-black uppercase tracking-widest rounded border border-purple-500/30">ECC</span>
            )}
          </div>
        </div>

        {/* Hardware Quick Presets */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1.5">
          {HW_PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => applyPreset(preset)}
              className="px-2.5 py-1.5 rounded-lg bg-black/60 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-bold text-zinc-400 hover:text-emerald-400 transition-all text-left truncate"
            >
              ⚡ {preset.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">Processador (CPU)</label>
            <select
              value={selectedCpuId}
              onChange={(e) => setSelectedCpuId(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
            >
              {availableCpus.map(cpu => (
                <option key={cpu.id} value={cpu.id}>{cpu.name} ({cpu.cores} Cores / {cpu.architecture})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">GPU / Acelerador de IA (VRAM)</label>
            <select
              value={selectedGpuId}
              onChange={(e) => setSelectedGpuId(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-purple-500/50 transition-colors"
            >
              {GPU_VRAM_OPTIONS.map(gpu => (
                <option key={gpu.id} value={gpu.id}>{gpu.label} — {gpu.bandwidth}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">Memória RAM (GB)</label>
              <input
                type="number"
                value={ramCapacity}
                onChange={(e) => setRamCapacity(parseInt(e.target.value) || 0)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">Tipo de RAM</label>
              <select
                value={selectedRamTypeId}
                onChange={(e) => setSelectedRamTypeId(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
              >
                {RAM_TYPES.map(ram => (
                  <option key={ram.id} value={ram.id}>{ram.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">Armazenamento (GB)</label>
              <input
                type="number"
                value={storageCapacity}
                onChange={(e) => setStorageCapacity(parseInt(e.target.value) || 0)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 block">Tipo de Disco</label>
              <select
                value={selectedStorageTypeId}
                onChange={(e) => setSelectedStorageTypeId(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors"
              >
                {STORAGE_TYPES.map(st => (
                  <option key={st.id} value={st.id}>{st.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* LLM Quantization Sizing Card */}
          <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-purple-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Capacidade Estimada para LLMs
              </span>
              <span className="text-[10px] font-mono text-zinc-400">{userGpu.vramGb}GB VRAM + {ramCapacity}GB RAM</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-black/50 border border-zinc-800 rounded-lg p-2">
                <div className="text-[9px] text-zinc-500 font-bold uppercase">100% GPU (Q4)</div>
                <div className="text-sm font-black text-emerald-400">
                  {llmCapacityEstimate.maxParamsQ4FullGpu > 0 ? `≤ ${llmCapacityEstimate.maxParamsQ4FullGpu}B` : 'CPU Only'}
                </div>
              </div>
              <div className="bg-black/50 border border-zinc-800 rounded-lg p-2">
                <div className="text-[9px] text-zinc-500 font-bold uppercase">GPU (Q8/FP8)</div>
                <div className="text-sm font-black text-blue-400">
                  {llmCapacityEstimate.maxParamsQ8Gpu > 0 ? `≤ ${llmCapacityEstimate.maxParamsQ8Gpu}B` : 'N/A'}
                </div>
              </div>
              <div className="bg-black/50 border border-zinc-800 rounded-lg p-2">
                <div className="text-[9px] text-zinc-500 font-bold uppercase">Híbrido RAM (Q4)</div>
                <div className="text-sm font-black text-purple-400">
                  ≤ {llmCapacityEstimate.maxParamsHybrid}B
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveHardware}
            className="w-full py-3 bg-emerald-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-emerald-500/10"
          >
            <ShieldCheck className="w-4 h-4" /> Salvar Configuração de Hardware
          </button>
        </div>

        <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              O simulador cruza arquitetura (x86/ARM), banda de memória, IOPS de disco e orçamento de VRAM para validar infraestruturas self-hosted, motores LLM e Agentes.
            </p>
          </div>
        </div>
      </div>

      {/* Platform Selector & Result */}
      <div className={`${hidePlatformSelector ? '' : 'lg:col-span-7'} space-y-6`}>
        {!hidePlatformSelector && (
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Search className="text-zinc-500 w-4 h-4" />
                <h3 className="font-bold text-lg">Selecione a Aplicação ({filteredPlatforms.length})</h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex bg-black p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => setCatalogMode('infra')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
                      catalogMode === 'infra' ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Layers className="w-3 h-3" /> Infra & Apps
                  </button>
                  <button
                    onClick={() => setCatalogMode('ai')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
                      catalogMode === 'ai' ? 'bg-purple-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Bot className="w-3 h-3" /> IA & Agentes
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-36 sm:w-44 bg-black border border-zinc-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[220px] overflow-y-auto pr-2">
              {filteredPlatforms.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlatformId(p.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedPlatformId === p.id
                      ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                      : 'bg-black border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="text-xs font-bold truncate">{p.name}</div>
                  <div className="text-[10px] opacity-60 truncate">{p.focus}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {selectedPlatform && simulationResult ? (
            <motion.div
              key={selectedPlatform.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-900/50 p-6 md:p-8 rounded-2xl border border-zinc-800 relative overflow-hidden"
            >
              <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[100px] opacity-20 rounded-full ${
                simulationResult.status === 'Perfect' ? 'bg-emerald-500' :
                simulationResult.status === 'Good' ? 'bg-blue-500' :
                simulationResult.status === 'Warning' ? 'bg-amber-500' : 'bg-red-500'
              }`} />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8 gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-2xl font-bold tracking-tight">{selectedPlatform.name}</h4>
                      {userCpu.isServer && (
                        <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                          <Server className="w-2 h-2" /> Server Grade
                        </span>
                      )}
                      {userRamType.isECC && (
                        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                          <ShieldCheck className="w-2 h-2" /> ECC Ready
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-500 text-sm mt-1">{selectedPlatform.focus}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-4xl font-black tracking-tighter ${
                      simulationResult.status === 'Perfect' ? 'text-emerald-500' :
                      simulationResult.status === 'Good' ? 'text-blue-500' :
                      simulationResult.status === 'Warning' ? 'text-amber-500' : 'text-red-500'
                    }`}>
                      {simulationResult.score}%
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Compatibilidade</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                      <Cpu className="w-3.5 h-3.5" /> CPU
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-1000"
                        style={{ width: `${Math.min((userCpu.cores / (simulationResult.rec.cpuCores || 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">Min: {simulationResult.min.cpuCores}</span>
                      <span className="text-emerald-500">Seu: {userCpu.cores}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                      <MemoryStick className="w-3.5 h-3.5" /> RAM
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-1000"
                        style={{ width: `${Math.min((ramCapacity / (simulationResult.rec.ram || 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">Min: {simulationResult.min.ram}GB</span>
                      <span className="text-emerald-500">Seu: {ramCapacity}GB</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                      <HardDrive className="w-3.5 h-3.5" /> Disco
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-1000"
                        style={{ width: `${Math.min((storageCapacity / (simulationResult.rec.storage || 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500">Min: {simulationResult.min.storage}GB</span>
                      <span className="text-emerald-500">Seu: {storageCapacity}GB</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-zinc-800">
                  {simulationResult.status === 'Perfect' && (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-emerald-500">
                          {isLLM ? 'Inferência / Orquestração de Alta Performance' : 'Stack Pronta para Produção'}
                        </div>
                        <p className="text-xs text-zinc-500">
                          {isLLM
                            ? 'Seu hardware supera os requisitos recomendados para operação fluida e estável.'
                            : 'Hardware de nível industrial detectado. Esta stack rodará com folga e estabilidade.'}
                        </p>
                      </div>
                    </>
                  )}
                  {simulationResult.status === 'Good' && (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-blue-500 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-blue-500">
                          {isLLM ? 'Operação Estável' : 'Desempenho Sólido'}
                        </div>
                        <p className="text-xs text-zinc-500">
                          Hardware atende bem aos requisitos. Boa fluidez para uso diário ou equipes pequenas.
                        </p>
                      </div>
                    </>
                  )}
                  {simulationResult.status === 'Warning' && (
                    <>
                      <AlertTriangle className="w-8 h-8 text-amber-500 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-amber-500">Recursos Limitados</div>
                        <p className="text-xs text-zinc-500">
                          {isLLM
                            ? 'Hardware próximo ao limite. Considere quantização Q4_K_M ou offloading híbrido.'
                            : 'Memória ou CPU limitados. A stack pode apresentar lentidão sob carga moderada.'}
                        </p>
                      </div>
                    </>
                  )}
                  {simulationResult.status === 'Critical' && (
                    <>
                      <XCircle className="w-8 h-8 text-red-500 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-red-500">Hardware Insuficiente</div>
                        <p className="text-xs text-zinc-500">
                          Requisitos mínimos não atingidos. Alto risco de gargalo de memória (OOM) ao iniciar serviços.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Real-time Metrics Delivery */}
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {isLLM ? (
                    <>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Tokens/Sec (Est.)</div>
                        <div className="text-xs font-bold text-emerald-500">
                          {userGpu.vramGb >= 12
                            ? `${Math.round(25 + userGpu.vramGb * 1.4)} t/s`
                            : `${Math.max(4, Math.round((userCpu.performanceScore / 1500) * (userRamType.speed / 3200) * (simulationResult.score / 100)))} t/s`}
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">GPU Selecionada</div>
                        <div className="text-xs font-bold text-blue-500">{userGpu.vramGb}GB VRAM</div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Requisito</div>
                        <div className="text-xs font-bold text-purple-500 truncate">{selectedPlatform.vramRequirement || selectedPlatform.hardwareRec}</div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Eficiência</div>
                        <div className="text-xs font-bold text-amber-500">{simulationResult.score}%</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Escalabilidade</div>
                        <div className="text-xs font-bold text-emerald-500">
                          {Math.round((userCpu.cores / 8) * (ramCapacity / 16) * 100)}%
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Confiabilidade</div>
                        <div className="text-xs font-bold text-blue-500">
                          {userCpu.isServer && userRamType.isECC ? '99.99%' : '99.9%'}
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">IOPS (Disco)</div>
                        <div className="text-xs font-bold text-purple-500">
                          {userStorageType.type === 'NVMe' ? 'Alta' : userStorageType.type === 'SSD' ? 'Média' : 'Baixa'}
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Enterprise Ready</div>
                        <div className="text-xs font-bold text-amber-500">
                          {Math.min(selectedPlatform.applicabilityMetrics?.enterpriseReady || 0, simulationResult.score)}%
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center bg-zinc-900/20 border border-dashed border-zinc-800 rounded-2xl text-zinc-500">
              <Gauge className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm font-medium">Selecione uma aplicação para iniciar a simulação</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
