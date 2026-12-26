import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import { OSINT_META, OSINT_PLAYBOOKS, OsintCategory } from '../osintData';
import {
  Shield,
  Search,
  Terminal,
  Copy,
  Check,
  Radar,
  Users,
  Globe,
  ShieldAlert,
  FileSearch,
  BrainCircuit,
  BookOpen,
  Download,
  Github,
  Lock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

type OsintFilterKey = 'all' | OsintCategory;

interface OsintCategoryMeta {
  key: OsintFilterKey;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  accentClass: string;
  activeBtnClass: string;
}

const OSINT_CATEGORIES: OsintCategoryMeta[] = [
  {
    key: 'all',
    label: 'Todos (Arsenal OSINT)',
    description: 'Catálogo curado de frameworks OSINT open-source: reconhecimento passivo, SOCMINT, mapeamento DNS/ASN, CTI, verificação forense de mídia e busca com IA privada.',
    icon: Shield,
    accentClass: 'text-emerald-400',
    activeBtnClass: 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20',
  },
  {
    key: 'recon',
    label: 'Recon & All-in-One',
    description: 'Motores de correlação automática, grafos visuais de vínculos, frameworks sandboxed em Rust e diretórios taxonômicos (SpiderFoot, Maltego, sn0int, Recon-ng, theHarvester, OSINT Framework).',
    icon: Radar,
    accentClass: 'text-cyan-400',
    activeBtnClass: 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-lg shadow-cyan-500/20',
  },
  {
    key: 'socmint',
    label: 'Pessoas, Usernames & E-mails',
    description: 'Auditoria de pegada digital, checagem de contas por handle/e-mail/telefone e scoring SOCMINT (Sherlock, Maigret, Social-Analyzer, PhoneInfoga, Holehe, Blackbird, GHunt).',
    icon: Users,
    accentClass: 'text-amber-400',
    activeBtnClass: 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20',
  },
  {
    key: 'infra',
    label: 'Domínio, DNS, Web & Rede',
    description: 'Scanners recursivos, pipelines ProjectDiscovery (Subfinder, dnsx, httpx, Katana, Nuclei), ffuf, WhatWeb, Gowitness, cloud_enum, Censys, BBOT, Amass e Shodan.',
    icon: Globe,
    accentClass: 'text-sky-400',
    activeBtnClass: 'bg-sky-500 text-zinc-950 border-sky-400 shadow-lg shadow-sky-500/20',
  },
  {
    key: 'cti',
    label: 'Threat Intel, Segredos & Leaks',
    description: 'Plataformas STIX 2.1, orquestradores IOC e auditoria de exposição em Git/vazamentos públicos (OpenCTI, IntelOwl, TruffleHog, Gitleaks, h8mail).',
    icon: ShieldAlert,
    accentClass: 'text-rose-400',
    activeBtnClass: 'bg-rose-500 text-zinc-950 border-rose-400 shadow-lg shadow-rose-500/20',
  },
  {
    key: 'media',
    label: 'Metadados, Mídia & OpSec',
    description: 'Extração forense EXIF/GPS, remoção irreversível de metadados e preservação arquivística com cadeia de custódia (ExifTool, MAT2, Bellingcat Auto-Archiver).',
    icon: FileSearch,
    accentClass: 'text-purple-400',
    activeBtnClass: 'bg-purple-500 text-zinc-950 border-purple-400 shadow-lg shadow-purple-500/20',
  },
  {
    key: 'ai-osint',
    label: 'OSINT com IA & Dark Web (Tor)',
    description: 'Metabusca sem rastreamento, Deep Search RAG local, crawlers .onion via Tor e agentes especializados de recon (Perplexica, SearXNG, Robin OSINT, TorBot, CAI, ARTEX).',
    icon: BrainCircuit,
    accentClass: 'text-orange-400',
    activeBtnClass: 'bg-orange-500 text-zinc-950 border-orange-400 shadow-lg shadow-orange-500/20',
  },
];

interface OsintCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const OsintCatalogView: React.FC<OsintCatalogViewProps> = ({ platforms, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<OsintFilterKey>('all');
  const [opsecFilter, setOpsecFilter] = useState<'all' | 'Passivo' | 'Híbrido' | 'Ativo / Recon'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showPlaybooks, setShowPlaybooks] = useState(false);

  const counts = useMemo(() => {
    const map: Record<OsintFilterKey, number> = {
      all: platforms.length,
      recon: 0,
      socmint: 0,
      infra: 0,
      cti: 0,
      media: 0,
      'ai-osint': 0,
    };
    for (const p of platforms) {
      const cat = OSINT_META[p.id]?.category;
      if (cat && map[cat] !== undefined) {
        map[cat]++;
      }
    }
    return map;
  }, [platforms]);

  const activeMeta = OSINT_CATEGORIES.find((c) => c.key === selectedCategory) || OSINT_CATEGORIES[0];
  const ActiveIcon = activeMeta.icon;

  const filteredPlatforms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return platforms.filter((p) => {
      const meta = OSINT_META[p.id];
      const matchesCat = selectedCategory === 'all' || meta?.category === selectedCategory;
      const matchesOpsec = opsecFilter === 'all' || meta?.opsecLevel === opsecFilter;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q) ||
        p.targetAudience.toLowerCase().includes(q) ||
        (meta?.tagline && meta.tagline.toLowerCase().includes(q)) ||
        (p.subcategories && p.subcategories.some((s) => s.toLowerCase().includes(q)));
      return matchesCat && matchesOpsec && matchesSearch;
    });
  }, [platforms, selectedCategory, opsecFilter, searchQuery]);

  const handleCopyCmd = (cmd: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* OpSec & Legal Notice + Playbooks Toggle */}
      <div className="bg-zinc-950/90 border border-emerald-500/20 rounded-2xl p-4 md:p-5 space-y-4 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-bold text-zinc-100">OSINT & Inteligência de Fontes Abertas</h2>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Uso Ético, Defensivo & OpSec
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Priorize coleta passiva, rode ferramentas em containers/VMs isoladas atrás de VPN/Tor e limite varreduras ativas exclusivamente a domínios próprios ou formalmente autorizados.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPlaybooks((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/40 text-xs font-bold text-zinc-200 transition-all shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Playbooks de Investigação ({OSINT_PLAYBOOKS.length})</span>
            {showPlaybooks ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showPlaybooks && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-900">
            {OSINT_PLAYBOOKS.map((pb) => (
              <div key={pb.id} className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-emerald-400">{pb.title}</h3>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(pb.category)}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-emerald-400 cursor-pointer"
                  >
                    Filtrar Categoria →
                  </button>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">{pb.objective}</p>
                <ul className="space-y-1 text-[11px] text-zinc-300 font-mono bg-black/40 border border-zinc-800/70 rounded-lg p-2.5">
                  {pb.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="text-[10px] text-amber-300/90 bg-amber-500/5 border border-amber-500/20 rounded-lg px-2.5 py-1.5">
                  <strong>OpSec:</strong> {pb.opsecTip}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Category Tabs Strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 space-y-4 shadow-xl">
        <div className="flex flex-wrap gap-2">
          {OSINT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;
            const count = counts[cat.key];

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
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
                    isActive ? 'bg-black/20 text-zinc-950 font-extrabold' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg bg-zinc-950 border border-zinc-800 ${activeMeta.accentClass}`}>
              <ActiveIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100">{activeMeta.label}</h3>
              <p className="text-xs text-zinc-400 mt-0.5">{activeMeta.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {(['all', 'Passivo', 'Híbrido', 'Ativo / Recon'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setOpsecFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                  opsecFilter === lvl
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:text-zinc-300'
                }`}
              >
                {lvl === 'all' ? 'Todos Modos' : lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-xl">
        <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar ferramentas OSINT por nome, username, DNS, CTI, EXIF, Tor, AI..."
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-all"
        />
      </div>

      {/* OSINT Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlatforms.map((p) => {
          const meta = OSINT_META[p.id];
          const hasCommand = p.installCommand;
          const isCopied = copiedId === p.id;
          const opsecBadgeClass =
            meta?.opsecLevel === 'Passivo'
              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
              : meta?.opsecLevel === 'Híbrido'
                ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                : 'text-rose-400 bg-rose-500/10 border-rose-500/20';

          return (
            <div
              key={p.id}
              onClick={() => onSelect(p)}
              className="bg-zinc-950/90 border border-zinc-800/80 hover:border-emerald-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5 cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md">
                        {meta?.tagline || 'OSINT'}
                      </span>
                      {meta?.opsecLevel && (
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${opsecBadgeClass}`}>
                          {meta.opsecLevel}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors mt-1.5">
                      {p.name}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                    {p.difficulty}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {p.focus}
                </p>

                {p.subcategories && p.subcategories.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900/90 border border-zinc-800/80 text-zinc-500"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 mt-4 border-t border-zinc-900">
                {hasCommand && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-between bg-zinc-900/80 border border-zinc-800/80 rounded-xl px-3 py-2 text-xs font-mono text-zinc-300"
                  >
                    <div className="flex items-center gap-2 truncate mr-2">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{p.installCommand}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopyCmd(p.installCommand!, p.id, e)}
                      className="p-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors shrink-0 cursor-pointer"
                      title="Copiar comando"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-1.5">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-800/80 transition-colors text-[10px] font-bold"
                        title="Repositório GitHub"
                      >
                        <Github className="w-3 h-3" /> Repo
                      </a>
                    )}
                    {p.docsUrl && (
                      <a
                        href={p.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 transition-colors text-[10px] font-bold"
                        title="Documentação Oficial"
                      >
                        <BookOpen className="w-3 h-3" /> Docs
                      </a>
                    )}
                    {p.downloadUrl && (
                      <a
                        href={p.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-colors text-[10px] font-bold"
                        title="Download / Releases"
                      >
                        <Download className="w-3 h-3" /> Baixar
                      </a>
                    )}
                  </div>
                  <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform shrink-0">
                    Ver Guia →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
