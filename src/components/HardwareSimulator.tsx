import React, { useState, useMemo, useEffect } from 'react';
import { CPUS, RAM_TYPES, STORAGE_TYPES } from '../hardwareData';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { parseHardwareString, calculateCompatibility } from '../lib/utils';
import { Cpu, HardDrive, MemoryStick, Gauge, CheckCircle2, AlertTriangle, XCircle, Info, Search, Server, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from './Toast';

interface HardwareSimulatorProps {
  initialPlatformId?: string | null;
  hidePlatformSelector?: boolean;
  isLLM?: boolean;
}

export function HardwareSimulator({ initialPlatformId, hidePlatformSelector = false, isLLM: propIsLLM = false }: HardwareSimulatorProps) {
  const [selectedPlatformId, setSelectedPlatformId] = useState<string | null>(initialPlatformId || null);
  const [searchTerm, setSearchTerm] = useState('');

  const allPlatforms = useMemo(() => [
    ...PLATFORMS, 
    ...WHITE_LABEL_PLATFORMS, 
    ...LLM_PLATFORMS, 
    ...STACK_PLATFORMS,
    ...VIRTUALIZATION_PLATFORMS,
    ...DISTRO_PLATFORMS,
    ...AI_OS_PLATFORMS,
    ...APP_HOSTS_PLATFORMS
  ], []);
  
  const selectedPlatform = useMemo(() => 
    allPlatforms.find(p => p.id === selectedPlatformId), 
    [allPlatforms, selectedPlatformId]
  );

  const isLLM = useMemo(() => {
    if (!selectedPlatform) return propIsLLM;
    return LLM_PLATFORMS.some(p => p.id === selectedPlatform.id);
  }, [selectedPlatform, propIsLLM]);

  const availableCpus = useMemo(() => {
    if (!isLLM) return CPUS;
    return CPUS.filter(cpu => cpu.supportsInference);
  }, [isLLM]);

  const filteredPlatforms = useMemo(() => {
    return allPlatforms.filter(p => 
      (isLLM ? LLM_PLATFORMS.some(lp => lp.id === p.id) : !LLM_PLATFORMS.some(lp => lp.id === p.id)) &&
      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
       p.focus.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [allPlatforms, isLLM, searchTerm]);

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
      return saved ? parseInt(saved) : 8;
    } catch {
      return 8;
    }
  });
  const [selectedRamTypeId, setSelectedRamTypeId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_ram_type') || RAM_TYPES[2].id;
    } catch {
      return RAM_TYPES[2].id;
    }
  });
  const [storageCapacity, setStorageCapacity] = useState(() => {
    try {
      const saved = localStorage.getItem('chimera_hw_st_cap');
      return saved ? parseInt(saved) : 256;
    } catch {
      return 256;
    }
  });
  const [selectedStorageTypeId, setSelectedStorageTypeId] = useState(() => {
    try {
      return localStorage.getItem('chimera_hw_st_type') || STORAGE_TYPES[2].id;
    } catch {
      return STORAGE_TYPES[2].id;
    }
  });

  const handleSaveHardware = () => {
    try {
      localStorage.setItem('chimera_hw_cpu', selectedCpuId);
      localStorage.setItem('chimera_hw_ram_cap', ramCapacity.toString());
      localStorage.setItem('chimera_hw_ram_type', selectedRamTypeId);
      localStorage.setItem('chimera_hw_st_cap', storageCapacity.toString());
      localStorage.setItem('chimera_hw_st_type', selectedStorageTypeId);
      showToast(
        'Configuração de Hardware Salva',
        'Seu perfil de hardware foi armazenado localmente para simulações futuras.',
        'success'
      );
    } catch (e) {
      showToast('Erro ao Salvar', 'Não foi possível salvar o perfil de hardware.', 'error');
    }
  };

  // Update selectedCpuId if availableCpus changes and current selection is no longer available
  useEffect(() => {
    if (!availableCpus.find(c => c.id === selectedCpuId)) {
      setSelectedCpuId(availableCpus[0].id);
    }
  }, [availableCpus, selectedCpuId]);

  // Update selectedPlatformId if initialPlatformId changes
  useEffect(() => {
    if (initialPlatformId) {
      setSelectedPlatformId(initialPlatformId);
    }
  }, [initialPlatformId]);

  const userCpu = useMemo(() => 
    availableCpus.find(c => c.id === selectedCpuId) || availableCpus[0],
    [availableCpus, selectedCpuId]
  );
  const userRamType = RAM_TYPES.find(r => r.id === selectedRamTypeId)!;
  const userStorageType = STORAGE_TYPES.find(s => s.id === selectedStorageTypeId)!;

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

    const score = calculateCompatibility(userSpecs, min, rec);

    return {
      score,
      min,
      rec,
      status: score >= 80 ? 'Perfect' : score >= 50 ? 'Good' : score >= 30 ? 'Warning' : 'Critical'
    };
  }, [selectedPlatform, userCpu, ramCapacity, userRamType, storageCapacity, userStorageType, storageCapacity]);

  return (
    <div className={`grid grid-cols-1 ${hidePlatformSelector ? '' : 'lg:grid-cols-12'} gap-8`}>
      {/* Hardware Configurator */}
      <div className={`${hidePlatformSelector ? '' : 'lg:col-span-5'} space-y-6 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800`}>
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="text-emerald-500 w-5 h-5" />
              <h3 className="font-bold text-lg">Configure Seu Hardware</h3>
              <div className="flex gap-2 ml-auto">
                {userCpu.isServer && (
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded border border-blue-500/30">Server Grade</span>
                )}
                {userRamType.isECC && (
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest rounded border border-purple-500/30">ECC Ready</span>
                )}
              </div>
            </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Processador (CPU)</label>
            <select 
              value={selectedCpuId}
              onChange={(e) => setSelectedCpuId(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
            >
              {availableCpus.map(cpu => (
                <option key={cpu.id} value={cpu.id}>{cpu.name} ({cpu.cores} Cores / {cpu.architecture})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Memória RAM (GB)</label>
              <input 
                type="number" 
                value={ramCapacity}
                onChange={(e) => setRamCapacity(parseInt(e.target.value) || 0)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Tipo de RAM</label>
              <select 
                value={selectedRamTypeId}
                onChange={(e) => setSelectedRamTypeId(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
              >
                {RAM_TYPES.map(ram => (
                  <option key={ram.id} value={ram.id}>{ram.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Armazenamento (GB)</label>
              <input 
                type="number" 
                value={storageCapacity}
                onChange={(e) => setStorageCapacity(parseInt(e.target.value) || 0)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Tipo de Disco</label>
              <select 
                value={selectedStorageTypeId}
                onChange={(e) => setSelectedStorageTypeId(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
              >
                {STORAGE_TYPES.map(st => (
                  <option key={st.id} value={st.id}>{st.name}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={handleSaveHardware}
            className="w-full py-3 mt-4 bg-emerald-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-emerald-500/10"
          >
            <ShieldCheck className="w-4 h-4" /> Salvar Configuração de Hardware
          </button>
        </div>

        <div className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-emerald-500 mt-0.5" />
            <p className="text-xs text-zinc-400 leading-relaxed">
              Este simulador utiliza algoritmos de compatibilidade baseados nos requisitos mínimos e recomendados de cada plataforma, considerando arquitetura, latência de disco e largura de banda de memória.
            </p>
          </div>
        </div>
      </div>

      {/* Platform Selector & Result */}
      <div className={`${hidePlatformSelector ? '' : 'lg:col-span-7'} space-y-6`}>
        {!hidePlatformSelector && (
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Search className="text-zinc-500 w-4 h-4" />
                <h3 className="font-bold text-lg">Selecione a Aplicação</h3>
              </div>
              <div className="relative w-48">
                <input 
                  type="text"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredPlatforms.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlatformId(p.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedPlatformId === p.id 
                      ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500' 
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
              className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute -top-24 -right-24 w-48 h-48 blur-[100px] opacity-20 rounded-full ${
                simulationResult.status === 'Perfect' ? 'bg-emerald-500' :
                simulationResult.status === 'Good' ? 'bg-blue-500' :
                simulationResult.status === 'Warning' ? 'bg-amber-500' : 'bg-red-500'
              }`} />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-2">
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
                    <p className="text-zinc-500 text-sm">{selectedPlatform.focus}</p>
                  </div>
                  <div className="text-right">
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
                        style={{ width: `${Math.min((ramCapacity / simulationResult.rec.ram) * 100, 100)}%` }}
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
                        style={{ width: `${Math.min((storageCapacity / simulationResult.rec.storage) * 100, 100)}%` }}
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
                          {isLLM ? 'Inferência de Alta Performance' : 'Stack Pronta para Produção'}
                        </div>
                        <p className="text-xs text-zinc-500">
                          {isLLM 
                            ? 'Seu hardware supera os requisitos recomendados. A inferência será rápida e estável.' 
                            : 'Hardware de nível industrial detectado. Esta stack rodará com uptime máximo e redundância.'}
                        </p>
                      </div>
                    </>
                  )}
                  {simulationResult.status === 'Good' && (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-blue-500 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-blue-500">
                          {isLLM ? 'Inferência Estável' : 'Desempenho Sólido'}
                        </div>
                        <p className="text-xs text-zinc-500">
                          {isLLM 
                            ? 'Hardware atende bem aos requisitos. Experiência de uso fluida para a maioria dos modelos.' 
                            : 'Configuração equilibrada. Ideal para ambientes de desenvolvimento e pequenas equipes.'}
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
                            ? 'Hardware próximo ao limite. Espere latência maior e possíveis gargalos de VRAM.' 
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
                          {isLLM 
                            ? 'Abaixo do mínimo necessário. Risco alto de falhas de memória (OOM) e travamentos.' 
                            : 'Requisitos mínimos não atingidos. A stack pode falhar ao iniciar serviços críticos.'}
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
                          {Math.round((userCpu.performanceScore / 1000) * (userRamType.speed / 3200) * (simulationResult.score / 100))} t/s
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">Latência</div>
                        <div className="text-xs font-bold text-blue-500">
                          {Math.max(100 - simulationResult.score, 10)}ms
                        </div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                        <div className="text-[8px] font-black text-zinc-600 uppercase mb-1">VRAM Requerida</div>
                        <div className="text-xs font-bold text-purple-500">{selectedPlatform.vramRequirement || 'N/A'}</div>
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
