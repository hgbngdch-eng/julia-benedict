import React, { useMemo } from 'react';
import { 
  X, 
  Cpu, 
  Zap, 
  Gauge, 
  Server, 
  Monitor, 
  CircuitBoard,
  ArrowRight,
  Info,
  Shield,
  BookOpen,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS } from '../data';
import { Platform } from '../types';

interface HardwareGuideProps {
  onClose: () => void;
  platforms?: Platform[];
  selectedPlatform?: Platform | null;
}

interface HardwareSpec {
  brand: string;
  model: string;
  ram: string;
  storage: string;
  notes: string;
  applicability: {
    containers: string;
    performance: string;
    efficiency: string;
    workload: string;
    scores: {
      enterpriseReady: number;
      researchFocus: number;
      personalUse: number;
      edgeComputing: number;
    };
  };
}

interface HardwareTier {
  id: string;
  name: string;
  description: string;
  platforms: string[];
  specs: HardwareSpec[];
}

const allAvailablePlatforms = [...PLATFORMS, ...WHITE_LABEL_PLATFORMS, ...LLM_PLATFORMS];

const hardwareTiers: HardwareTier[] = [
  {
    id: 'low',
    name: 'Low-End / Legacy',
    description: 'Hardware antigo ou de baixíssimo consumo. Ideal para serviços críticos leves.',
    platforms: ['Pi-hole', 'WireGuard', 'Nginx Proxy Manager', 'Uptime Kuma'],
    specs: [
      {
        brand: 'Intel',
        model: 'Core 2 Duo E7200 (2.53GHz)',
        ram: '2GB DDR2 667MHz',
        storage: '160GB HDD / 120GB SSD',
        notes: 'Consumo alto de energia pelo desempenho entregue.',
        applicability: {
          containers: '3-5 leves',
          performance: 'Baixa (Single Task)',
          efficiency: '2/10',
          workload: 'Serviços de rede estáticos',
          scores: { enterpriseReady: 15, researchFocus: 20, personalUse: 10, edgeComputing: 5 }
        }
      },
      {
        brand: 'AMD',
        model: 'Athlon 64 X2 5000+',
        ram: '2GB DDR2 800MHz',
        storage: '160GB HDD',
        notes: 'Equivalente ao Core 2 Duo, focado em tarefas básicas.',
        applicability: {
          containers: '2-4 leves',
          performance: 'Baixa',
          efficiency: '2/10',
          workload: 'DNS / VPN simples',
          scores: { enterpriseReady: 10, researchFocus: 15, personalUse: 5, edgeComputing: 5 }
        }
      },
      {
        brand: 'ARM',
        model: 'Raspberry Pi 3B+ / Zero 2W',
        ram: '512MB - 1GB LPDDR2',
        storage: '16GB MicroSD Class 10',
        notes: 'Eficiência energética máxima. Silencioso.',
        applicability: {
          containers: '5-8 micro-serviços',
          performance: 'Otimizada para ARM',
          efficiency: '10/10',
          workload: 'IoT / Automação leve',
          scores: { enterpriseReady: 20, researchFocus: 30, personalUse: 10, edgeComputing: 10 }
        }
      }
    ]
  },
  {
    id: 'mid',
    name: 'Mid-Range / Prosumer',
    description: 'O "sweet spot" para homelabs. Suporta múltiplos containers e transcodificação.',
    platforms: ['Home Assistant', 'Plex/Jellyfin', 'Typebot', 'Evolution API', 'Botpress', 'Whaticket', 'Chatwoot', 'Mautic', 'n8n', 'Ghost', 'Directus', 'Rocket.Chat', 'Matomo', 'Listmonk', 'Umami', 'Gitea', 'Woodpecker CI'],
    specs: [
      {
        brand: 'Intel',
        model: 'Core i5-8400 / i3-10100',
        ram: '16GB DDR4 2666MHz',
        storage: '500GB NVMe + 2TB HDD',
        notes: 'QuickSync é excelente para transcodificação de vídeo.',
        applicability: {
          containers: '20-30 variados',
          performance: 'Alta (Media Focus)',
          efficiency: '7/10',
          workload: 'Media Server / Cloud Pessoal',
          scores: { enterpriseReady: 85, researchFocus: 80, personalUse: 75, edgeComputing: 95 }
        }
      },
      {
        brand: 'AMD',
        model: 'Ryzen 5 3600 / 5600G',
        ram: '16GB DDR4 3200MHz',
        storage: '500GB NVMe + 2TB HDD',
        notes: 'Melhor desempenho multi-core para compilação e VMs.',
        applicability: {
          containers: '25-40 variados',
          performance: 'Alta (Multi-thread)',
          efficiency: '8/10',
          workload: 'Desenvolvimento / Virtualização',
          scores: { enterpriseReady: 90, researchFocus: 95, personalUse: 85, edgeComputing: 70 }
        }
      },
      {
        brand: 'ARM',
        model: 'Raspberry Pi 5 (8GB) / Orange Pi 5',
        ram: '8GB - 16GB LPDDR4',
        storage: 'NVMe via HAT / SSD USB 3.0',
        notes: 'Poderoso o suficiente para substituir desktops leves.',
        applicability: {
          containers: '15-20 otimizados',
          performance: 'Excelente para ARM64',
          efficiency: '9/10',
          workload: 'Homelab Compacto / Edge',
          scores: { enterpriseReady: 70, researchFocus: 75, personalUse: 60, edgeComputing: 60 }
        }
      }
    ]
  },
  {
    id: 'high',
    name: 'High-End / Enterprise',
    description: 'Poder bruto para virtualização pesada, automação em larga escala e IA de alto desempenho.',
    platforms: ['Proxmox Cluster', 'Kubernetes (K8s)', 'TrueNAS SCALE', 'Local LLMs', 'Appsmith', 'Metabase', 'Baserow (Large Scale)', 'Supabase (Self-hosted)', 'vLLM', 'Ollama (Enterprise)'],
    specs: [
      {
        brand: 'Intel',
        model: 'Xeon w9-3495X (Sapphire Rapids)',
        ram: '128GB - 512GB ECC DDR5 5600MHz',
        storage: 'NVMe RAID 10 (Enterprise)',
        notes: 'Suporte a AMX para aceleração de IA. Estabilidade extrema.',
        applicability: {
          containers: '200+',
          performance: 'Extrema (AI/ML Focus)',
          efficiency: '6/10',
          workload: 'Enterprise AI / Database Cluster',
          scores: { enterpriseReady: 100, researchFocus: 95, personalUse: 100, edgeComputing: 70 }
        }
      },
      {
        brand: 'Intel',
        model: 'Xeon Silver 4210 / i9-13900K',
        ram: '64GB - 128GB ECC DDR4',
        storage: 'ZFS Pool (4x 4TB Enterprise)',
        notes: 'Foco em estabilidade 24/7 e múltiplas threads.',
        applicability: {
          containers: '100+',
          performance: 'Extrema (Stability)',
          efficiency: '5/10',
          workload: 'Enterprise / Database Cluster',
          scores: { enterpriseReady: 95, researchFocus: 90, personalUse: 100, edgeComputing: 80 }
        }
      },
      {
        brand: 'AMD',
        model: 'EPYC 9654 (96 Cores / 192 Threads)',
        ram: '256GB - 1TB ECC DDR5',
        storage: 'ZFS Pool (8x 7.68TB NVMe)',
        notes: 'Líder absoluto em densidade de cores e largura de banda de memória.',
        applicability: {
          containers: '300+',
          performance: 'Incomparável (Multi-thread)',
          efficiency: '7/10',
          workload: 'Massive Inference / Big Data',
          scores: { enterpriseReady: 100, researchFocus: 100, personalUse: 90, edgeComputing: 60 }
        }
      },
      {
        brand: 'AMD',
        model: 'EPYC 7302P / Ryzen 9 7950X',
        ram: '64GB - 128GB ECC DDR5',
        storage: 'ZFS Pool (4x 4TB Enterprise)',
        notes: 'Líder em densidade de cores e largura de banda PCIe.',
        applicability: {
          containers: '120+',
          performance: 'Extrema (Raw Power)',
          efficiency: '6/10',
          workload: 'IA / Big Data / Render',
          scores: { enterpriseReady: 100, researchFocus: 100, personalUse: 95, edgeComputing: 85 }
        }
      },
      {
        brand: 'ARM',
        model: 'Ampere Altra Max (128 Cores)',
        ram: '128GB - 256GB DDR4 ECC',
        storage: 'NVMe RAID',
        notes: 'Eficiência energética imbatível para densidade de containers.',
        applicability: {
          containers: '250+ ARM-native',
          performance: 'Alta Densidade',
          efficiency: '10/10',
          workload: 'Cloud-native Hosting / Edge AI',
          scores: { enterpriseReady: 95, researchFocus: 90, personalUse: 85, edgeComputing: 90 }
        }
      },
      {
        brand: 'ARM',
        model: 'Ampere Altra / HoneyComb LX2',
        ram: '32GB - 64GB DDR4',
        storage: 'NVMe RAID',
        notes: 'Cloud-native local. Eficiência absurda em multi-thread.',
        applicability: {
          containers: '80+ ARM-native',
          performance: 'Alta Densidade',
          efficiency: '10/10',
          workload: 'Cloud-native Dev / Web Hosting',
          scores: { enterpriseReady: 95, researchFocus: 90, personalUse: 85, edgeComputing: 50 }
        }
      }
    ]
  }
];

const metrics = [
  { label: 'Eficiência Térmica', value: 'ARM > AMD EPYC > Intel Xeon' },
  { label: 'Custo por Core', value: 'AMD EPYC > ARM > Intel' },
  { label: 'Compatibilidade', value: 'x86_64 (Intel/AMD) > ARM64' },
  { label: 'Longevidade', value: 'Enterprise (ECC) > Prosumer > SBCs' }
];

export const HardwareGuide: React.FC<HardwareGuideProps> = ({ onClose, platforms, selectedPlatform }) => {
  // Calculate average metrics for the current context if platforms are provided
  const contextMetrics = useMemo(() => {
    if (!platforms || platforms.length === 0) return null;
    
    const count = platforms.length;
    const totals = platforms.reduce((acc, p) => {
      if (!p.applicabilityMetrics) return acc;
      return {
        enterpriseReady: acc.enterpriseReady + p.applicabilityMetrics.enterpriseReady,
        researchFocus: acc.researchFocus + p.applicabilityMetrics.researchFocus,
        personalUse: acc.personalUse + p.applicabilityMetrics.personalUse,
        edgeComputing: acc.edgeComputing + p.applicabilityMetrics.edgeComputing,
      };
    }, { enterpriseReady: 0, researchFocus: 0, personalUse: 0, edgeComputing: 0 });

    return {
      enterpriseReady: Math.round(totals.enterpriseReady / count),
      researchFocus: Math.round(totals.researchFocus / count),
      personalUse: Math.round(totals.personalUse / count),
      edgeComputing: Math.round(totals.edgeComputing / count),
    };
  }, [platforms]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl overflow-y-auto p-6 md:p-12"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-8">
          <div className="space-y-2">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-zinc-100 flex items-center gap-4">
              <CircuitBoard className="w-10 h-10 text-emerald-500" />
              Guia de Hardware 2026
            </h2>
            <p className="text-zinc-500 font-medium">
              {selectedPlatform 
                ? `Análise de hardware para ${selectedPlatform.name}`
                : platforms === WHITE_LABEL_PLATFORMS 
                  ? 'Métricas de aplicabilidade para soluções White Label.'
                  : 'Métricas de aplicabilidade e exemplos de infraestrutura.'}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 rounded-2xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Context Metrics Bar */}
        {contextMetrics && !selectedPlatform && (
          <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Média de Aplicabilidade da Seção</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Enterprise Ready', value: contextMetrics.enterpriseReady },
                { label: 'Research Focus', value: contextMetrics.researchFocus },
                { label: 'Personal Use', value: contextMetrics.personalUse },
                { label: 'Edge Computing', value: contextMetrics.edgeComputing },
              ].map((m, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase">
                    <span>{m.label}</span>
                    <span>{m.value}%</span>
                  </div>
                  <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${m.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Selected Platform Metrics */}
        {selectedPlatform && selectedPlatform.applicabilityMetrics && (
          <div className="p-8 bg-blue-500/5 border border-blue-500/20 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-black text-zinc-100 uppercase tracking-tight">Foco de {selectedPlatform.name}</h3>
                <p className="text-zinc-500 text-sm">Métricas que definem o hardware ideal para esta aplicação.</p>
              </div>
              <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <span className="text-blue-500 font-black text-xs uppercase tracking-widest">{selectedPlatform.difficulty}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Enterprise Ready', score: selectedPlatform.applicabilityMetrics.enterpriseReady, icon: Shield },
                { label: 'Research Focus', score: selectedPlatform.applicabilityMetrics.researchFocus, icon: BookOpen },
                { label: 'Personal Use', score: selectedPlatform.applicabilityMetrics.personalUse, icon: Users },
                { label: 'Edge Computing', score: selectedPlatform.applicabilityMetrics.edgeComputing, icon: Zap },
              ].map((metric, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <metric.icon className="w-3 h-3 text-blue-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{metric.label}</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-black text-zinc-100">{metric.score}</span>
                    <span className="text-zinc-600 text-sm font-bold mb-1">%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.score}%` }}
                      className="h-full bg-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Metrics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <div key={i} className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">{m.label}</span>
              <p className="text-zinc-100 text-xs font-bold">{m.value}</p>
            </div>
          ))}
        </div>

        {/* Tiers */}
        <div className="space-y-16">
          {hardwareTiers.map((tier) => (
            <section key={tier.id} className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-zinc-100">{tier.name}</h3>
                  <p className="text-zinc-500 max-w-2xl">{tier.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tier.platforms.map((p, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-lg">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {tier.specs.map((spec, i) => (
                  <div key={i} className="group relative p-8 bg-[#080808] border border-zinc-800 rounded-3xl hover:border-emerald-500/50 transition-all">
                    <div className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-widest text-zinc-800 group-hover:text-emerald-500/30 transition-colors">
                      {spec.brand}
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center">
                          {spec.brand === 'ARM' ? <Zap className="w-6 h-6 text-yellow-500" /> : <Cpu className="w-6 h-6 text-blue-500" />}
                        </div>
                        <div>
                          <h4 className="text-zinc-100 font-bold">{spec.model}</h4>
                          <span className="text-zinc-500 text-[10px] uppercase font-black tracking-widest">{spec.brand} Architecture</span>
                        </div>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-zinc-900">
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-600 text-[10px] uppercase font-bold">Memória RAM</span>
                          <span className="text-zinc-300 text-xs font-mono">{spec.ram}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-600 text-[10px] uppercase font-bold">Armazenamento</span>
                          <span className="text-zinc-300 text-xs font-mono">{spec.storage}</span>
                        </div>
                      </div>

                      <div className="p-4 bg-zinc-900/30 rounded-xl">
                        <p className="text-zinc-500 text-[10px] leading-relaxed italic">
                          <Info className="w-3 h-3 inline mr-1 mb-0.5" /> {spec.notes}
                        </p>
                      </div>

                      {/* Applicability Metrics */}
                      <div className="pt-4 space-y-4 border-t border-zinc-900">
                        <h5 className="text-[9px] font-black uppercase tracking-widest text-emerald-500/70">Métricas de Aplicabilidade</h5>
                        
                        {/* Text Grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <span className="text-zinc-600 text-[8px] uppercase font-bold">Containers</span>
                            <p className="text-zinc-300 text-[10px] font-bold">{spec.applicability.containers}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-zinc-600 text-[8px] uppercase font-bold">Carga Ideal</span>
                            <p className="text-zinc-300 text-[10px] font-bold">{spec.applicability.workload}</p>
                          </div>
                        </div>

                        {/* Visual Bars */}
                        <div className="space-y-3 pt-2">
                          {[
                            { label: 'Enterprise Ready', score: spec.applicability.scores.enterpriseReady },
                            { label: 'Research Focus', score: spec.applicability.scores.researchFocus },
                            { label: 'Personal Use', score: spec.applicability.scores.personalUse },
                            { label: 'Edge Computing', score: spec.applicability.scores.edgeComputing },
                          ].map((bar, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between items-center text-[8px] uppercase font-bold">
                                <span className="text-zinc-500">{bar.label}</span>
                                <span className="text-zinc-400">{bar.score}%</span>
                              </div>
                              <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${bar.score}%` }}
                                  transition={{ duration: 1, delay: 0.5 }}
                                  className={`h-full rounded-full ${
                                    bar.score > 80 ? 'bg-emerald-500' : 
                                    bar.score > 50 ? 'bg-blue-500' : 
                                    'bg-zinc-700'
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="pt-12 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-xs font-medium mb-8">
            Nota: Em 2026, a virtualização (Proxmox/ESXi) é a norma para hardware Mid e High-end.
          </p>
          <button 
            onClick={onClose}
            className="px-12 py-4 bg-emerald-500 text-zinc-950 rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-emerald-400 transition-all active:scale-95"
          >
            Entendido, Voltar
          </button>
        </div>
      </div>
    </motion.div>
  );
};
