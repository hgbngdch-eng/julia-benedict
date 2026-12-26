import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import { PlatformTable } from './PlatformTable';
import { Server, Layers, Shield, Network, Cpu, Terminal, LayoutGrid } from 'lucide-react';
import { getOsDeliveryTier } from '../osDeliveryTier';
import {
  OsDeliveryTierFilter,
  OsTierFilterKey,
  buildOsTierBadgeMap,
} from './OsDeliveryTierFilter';

export type OsCategoryKey =
  | 'all'
  | 'server'
  | 'immutable'
  | 'minimal'
  | 'network'
  | 'sbc'
  | 'bsd';

interface OsCategoryMeta {
  key: OsCategoryKey;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  match: (p: Platform) => boolean;
}

const SBC_IDS = new Set(['dietpi', 'armbian', 'raspberry-pi-os']);

export const OS_CATEGORIES: OsCategoryMeta[] = [
  {
    key: 'all',
    label: 'Todos os Sistemas',
    description: 'Sistemas operacionais puros para servidores, virtualização, containers, rede e borda. Workstations IA, servidores IA e sistemas agênticos ficam na aba dedicada "Workstations IA & Agênticos".',
    icon: LayoutGrid,
    match: () => true,
  },
  {
    key: 'server',
    label: 'Servidores & Enterprise',
    description: 'Distribuições estáveis para datacenter, hosts KVM, bancos de dados e infraestrutura corporativa (Debian, Ubuntu Server, RHEL, Rocky, AlmaLinux, Oracle, Fedora, openSUSE).',
    icon: Server,
    match: (p) => p.visualCategory === 'os-server',
  },
  {
    key: 'immutable',
    label: 'Imutáveis & Containers',
    description: 'Sistemas atômicos e declarativos projetados para Kubernetes, Docker, Podman e frotas auto-atualizáveis (Talos, Flatcar, Fedora CoreOS, Bottlerocket, Kairos, NixOS, MicroOS).',
    icon: Layers,
    match: (p) => p.visualCategory === 'os-immutable',
  },
  {
    key: 'minimal',
    label: 'Minimalistas & Segurança',
    description: 'Sistemas ultraleves, microkernels e ambientes endurecidos com superfície mínima de ataque (Alpine, Wolfi, Void, Chimera, seL4, HardenedBSD).',
    icon: Shield,
    match: (p) => p.visualCategory === 'os-minimal',
  },
  {
    key: 'network',
    label: 'Firewalls & Rede',
    description: 'Sistemas especializados em roteamento BGP/OSPF, firewall stateful, VLANs, VPN e borda de rede (OPNsense, pfSense, VyOS, OpenWrt, IPFire).',
    icon: Network,
    match: (p) => p.visualCategory === 'os-network',
  },
  {
    key: 'sbc',
    label: 'SBC / ARM',
    description: 'Distribuições enxutas otimizadas para placas single-board e homelabs de baixo consumo (DietPi, Armbian, Raspberry Pi OS Lite).',
    icon: Cpu,
    match: (p) => SBC_IDS.has(p.id),
  },
  {
    key: 'bsd',
    label: 'BSD & illumos',
    description: 'Família Unix clássica focada em ZFS, Jails, DTrace, segurança auditada e redes (FreeBSD, OpenBSD, NetBSD, DragonFly BSD, OpenIndiana).',
    icon: Terminal,
    match: (p) => p.visualCategory === 'os-bsd' && !SBC_IDS.has(p.id),
  },
];

interface DistroCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const DistroCatalogView: React.FC<DistroCatalogViewProps> = ({ platforms, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<OsCategoryKey>('all');
  const [selectedTier, setSelectedTier] = useState<OsTierFilterKey>('all');

  const counts = useMemo(() => {
    const map: Record<OsCategoryKey, number> = {
      all: platforms.length,
      server: 0,
      immutable: 0,
      minimal: 0,
      network: 0,
      sbc: 0,
      bsd: 0,
    };
    for (const cat of OS_CATEGORIES) {
      if (cat.key === 'all') continue;
      map[cat.key] = platforms.filter(cat.match).length;
    }
    return map;
  }, [platforms]);

  const activeMeta = OS_CATEGORIES.find((c) => c.key === selectedCategory) || OS_CATEGORIES[0];

  const categoryPlatforms = useMemo(() => {
    return platforms.filter(activeMeta.match);
  }, [platforms, activeMeta]);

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
          {OS_CATEGORIES.map((cat) => {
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
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100 shadow-md'
                    : 'bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-black/15 text-zinc-900'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {counts[cat.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-start gap-2.5 pt-2 border-t border-zinc-800/70">
          <ActiveIcon className="w-4 h-4 mt-0.5 shrink-0 text-zinc-400" />
          <p className="text-xs text-zinc-400 leading-relaxed">
            <span className="font-bold text-zinc-200">{activeMeta.label}:</span> {activeMeta.description}
          </p>
        </div>

        <OsDeliveryTierFilter
          platforms={categoryPlatforms}
          selectedTier={selectedTier}
          onChange={setSelectedTier}
          contextHint="Dica: appliances completos de NAS/apps (ZimaOS, umbrelOS, CasaOS, TrueNAS) ficam em Hosts de Aplicação; sistemas completos de IA e agentes ficam em Workstations IA & Agênticos."
        />
      </div>

      <PlatformTable
        platforms={filteredPlatforms}
        onSelect={onSelect}
        metaLabelMap={metaLabelMap}
      />
    </div>
  );
};
