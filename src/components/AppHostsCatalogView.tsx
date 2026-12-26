import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import { APP_HOST_META, AppHostCategory } from '../appHostsData';
import { getOsDeliveryTier } from '../osDeliveryTier';
import {
  OsDeliveryTierFilter,
  OsTierFilterKey,
  buildOsTierBadgeMap,
} from './OsDeliveryTierFilter';
import { PlatformTable } from './PlatformTable';
import {
  LayoutGrid,
  HardDrive,
  Home,
  Boxes,
  Cpu,
  Info,
  ShieldCheck,
  FolderLock,
  Layers,
} from 'lucide-react';

type AppHostFilterKey = 'all' | AppHostCategory;

interface AppHostCategoryMeta {
  key: AppHostFilterKey;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  accentClass: string;
  activeBtnClass: string;
}

const APP_HOST_CATEGORIES: AppHostCategoryMeta[] = [
  {
    key: 'all',
    label: 'Todos os Hosts & Appliances',
    description:
      'Catálogo unificado de 30 plataformas de homelab, nuvem pessoal, servidores de armazenamento e appliances turnkey de aplicações.',
    icon: LayoutGrid,
    accentClass: 'text-indigo-400',
    activeBtnClass: 'bg-indigo-500 text-zinc-950 border-indigo-400 shadow-lg shadow-indigo-500/20',
  },
  {
    key: 'homeserver',
    label: 'Nuvem Pessoal & Home Server',
    description:
      'Sistemas com foco em experiência do usuário, loja de aplicativos de 1 clique, privacidade, dashboard amigável e automação doméstica (ZimaOS, Umbrel, CasaOS, RunTipi, Cosmos, StartOS, Cozy Cloud, FreedomBox).',
    icon: Home,
    accentClass: 'text-sky-400',
    activeBtnClass: 'bg-sky-500 text-zinc-950 border-sky-400 shadow-lg shadow-sky-500/20',
  },
  {
    key: 'nas',
    label: 'NAS & Storage Appliances',
    description:
      'Soluções com foco primordial em resiliência de dados, pools heterogêneos, ZFS/Btrfs, compartilhamento SMB/NFS/iSCSI e snapshots (Unraid, TrueNAS SCALE, OpenMediaVault, Synology DSM, QNAP QTS, Asustor ADM, TerraMaster TOS, HexOS, Rockstor, XigmaNAS, EasyNAS, Arc Loader DSM).',
    icon: HardDrive,
    accentClass: 'text-emerald-400',
    activeBtnClass: 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20',
  },
  {
    key: 'apphost',
    label: 'Servidores de Aplicação & PaaS',
    description:
      'Plataformas voltadas a orquestrar múltiplos containers, compose files, reverse proxies automáticos, certificados TLS e pipelines de deploy (Dockge, Easypanel, Sandstorm, Cloudron, Nextcloud AIO, YunoHost, NethServer).',
    icon: Boxes,
    accentClass: 'text-amber-400',
    activeBtnClass: 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20',
  },
  {
    key: 'specialized',
    label: 'Appliances Especializados & IoT',
    description:
      'Sistemas construídos para funções pontuais de alta demanda, como automação residencial avançada, diretório corporativo/SSO ou catálogo pronto de serviços web (Home Assistant OS, Univention UCS, TurnKey Linux).',
    icon: Cpu,
    accentClass: 'text-purple-400',
    activeBtnClass: 'bg-purple-500 text-zinc-950 border-purple-400 shadow-lg shadow-purple-500/20',
  },
];

interface AppHostsCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const AppHostsCatalogView: React.FC<AppHostsCatalogViewProps> = ({ platforms, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<AppHostFilterKey>('all');
  const [selectedTier, setSelectedTier] = useState<OsTierFilterKey>('all');
  const [showArchitectureGuide, setShowArchitectureGuide] = useState(false);

  const counts = useMemo(() => {
    const map: Record<AppHostFilterKey, number> = {
      all: platforms.length,
      homeserver: 0,
      nas: 0,
      apphost: 0,
      specialized: 0,
    };
    for (const p of platforms) {
      const cat = APP_HOST_META[p.id]?.category;
      if (cat) map[cat] = (map[cat] || 0) + 1;
    }
    return map;
  }, [platforms]);

  const activeMeta = APP_HOST_CATEGORIES.find((c) => c.key === selectedCategory) || APP_HOST_CATEGORIES[0];

  const categoryPlatforms = useMemo(() => {
    if (selectedCategory === 'all') return platforms;
    return platforms.filter((p) => APP_HOST_META[p.id]?.category === selectedCategory);
  }, [platforms, selectedCategory]);

  const filteredPlatforms = useMemo(() => {
    if (selectedTier === 'all') return categoryPlatforms;
    return categoryPlatforms.filter((p) => getOsDeliveryTier(p.id)?.tier === selectedTier);
  }, [categoryPlatforms, selectedTier]);

  const metaLabelMap = useMemo(() => buildOsTierBadgeMap(platforms), [platforms]);

  const ActiveIcon = activeMeta.icon;

  return (
    <div className="space-y-6">
      {/* Category Tabs Strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 space-y-4 shadow-xl">
        <div className="flex flex-wrap gap-2">
          {APP_HOST_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;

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
                    ? cat.activeBtnClass
                    : 'bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-black/15 text-zinc-900 font-extrabold' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {counts[cat.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-start justify-between gap-3 pt-2 border-t border-zinc-800/70">
          <div className="flex items-start gap-2.5">
            <ActiveIcon className={`w-4 h-4 mt-0.5 shrink-0 ${activeMeta.accentClass}`} />
            <p className="text-xs text-zinc-400 leading-relaxed max-w-4xl">
              <span className="font-bold text-zinc-200">{activeMeta.label}:</span> {activeMeta.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowArchitectureGuide(!showArchitectureGuide)}
            className="text-[11px] font-semibold text-zinc-400 hover:text-indigo-400 flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-indigo-500/40 transition-colors cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-indigo-400" />
            <span>{showArchitectureGuide ? 'Ocultar Guia' : 'Entenda os Tipos'}</span>
          </button>
        </div>

        {/* Collapsible Architecture Guide */}
        {showArchitectureGuide && (
          <div className="pt-3 border-t border-zinc-800/50 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-sky-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-sky-400">
                <Home className="w-3.5 h-3.5" />
                <span>Nuvem Pessoal & Homelab</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Priorizam conveniência extrema, lojas de 1 clique, visualização gráfica de consumo e auto-hospedagem sem precisar lidar com linha de comando diária.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                <FolderLock className="w-3.5 h-3.5" />
                <span>NAS, Storage & ZFS/Btrfs</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Foco total na segurança dos arquivos, arrays com tolerância a falha (RAID/SHR/ZFS), scrubber de integridade e pools com suporte a SSD Cache e deduplicação.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-amber-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-amber-400">
                <Layers className="w-3.5 h-3.5" />
                <span>PaaS & Docker Stacks</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Projetados para rodar múltiplos microserviços e compose.yaml simultâneos com roteamento de domínios, Let's Encrypt automático e monitoramento de saúde.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Delivery Tier Filter: Pure vs Enhanced vs Turnkey */}
      <OsDeliveryTierFilter
        platforms={categoryPlatforms}
        selectedTier={selectedTier}
        onChange={setSelectedTier}
        contextHint={`em "${activeMeta.label}"`}
      />

      {/* Main Table */}
      <PlatformTable
        platforms={filteredPlatforms}
        onSelect={onSelect}
        metaLabelMap={metaLabelMap}
      />
    </div>
  );
};
