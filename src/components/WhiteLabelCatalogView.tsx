import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import {
  WHITE_LABEL_CATEGORIES_CONFIG,
  WHITE_LABEL_META,
  WhiteLabelCategoryKey,
} from '../whiteLabelData';
import { PlatformTable } from './PlatformTable';
import {
  LayoutGrid,
  FileText,
  Briefcase,
  Bot,
  Terminal,
  Layout,
  GitBranch,
  MessageSquare,
  Layers,
  Search,
  Server,
  Database,
  BarChart3,
  Info,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface CategoryStyleMeta {
  icon: React.FC<{ className?: string }>;
  accentColor: string;
  activeBtnClass: string;
}

const CATEGORY_STYLES: Record<WhiteLabelCategoryKey, CategoryStyleMeta> = {
  all: {
    icon: LayoutGrid,
    accentColor: 'text-blue-400',
    activeBtnClass: 'bg-blue-500 text-zinc-950 border-blue-400 shadow-lg shadow-blue-500/20',
  },
  cms: {
    icon: FileText,
    accentColor: 'text-amber-400',
    activeBtnClass: 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20',
  },
  crm: {
    icon: Briefcase,
    accentColor: 'text-sky-400',
    activeBtnClass: 'bg-sky-500 text-zinc-950 border-sky-400 shadow-lg shadow-sky-500/20',
  },
  bot: {
    icon: Bot,
    accentColor: 'text-emerald-400',
    activeBtnClass: 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20',
  },
  api: {
    icon: Terminal,
    accentColor: 'text-lime-400',
    activeBtnClass: 'bg-lime-500 text-zinc-950 border-lime-400 shadow-lg shadow-lime-500/20',
  },
  framework: {
    icon: Layout,
    accentColor: 'text-orange-400',
    activeBtnClass: 'bg-orange-500 text-zinc-950 border-orange-400 shadow-lg shadow-orange-500/20',
  },
  workflow: {
    icon: GitBranch,
    accentColor: 'text-purple-400',
    activeBtnClass: 'bg-purple-500 text-zinc-950 border-purple-400 shadow-lg shadow-purple-500/20',
  },
  livechat: {
    icon: MessageSquare,
    accentColor: 'text-pink-400',
    activeBtnClass: 'bg-pink-500 text-zinc-950 border-pink-400 shadow-lg shadow-pink-500/20',
  },
  hostfrontend: {
    icon: Layers,
    accentColor: 'text-teal-400',
    activeBtnClass: 'bg-teal-500 text-zinc-950 border-teal-400 shadow-lg shadow-teal-500/20',
  },
  search: {
    icon: Search,
    accentColor: 'text-rose-400',
    activeBtnClass: 'bg-rose-500 text-zinc-950 border-rose-400 shadow-lg shadow-rose-500/20',
  },
  backend: {
    icon: Server,
    accentColor: 'text-cyan-400',
    activeBtnClass: 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-lg shadow-cyan-500/20',
  },
  database: {
    icon: Database,
    accentColor: 'text-indigo-400',
    activeBtnClass: 'bg-indigo-500 text-zinc-950 border-indigo-400 shadow-lg shadow-indigo-500/20',
  },
  analytics: {
    icon: BarChart3,
    accentColor: 'text-violet-400',
    activeBtnClass: 'bg-violet-500 text-zinc-950 border-violet-400 shadow-lg shadow-violet-500/20',
  },
};

interface WhiteLabelCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const WhiteLabelCatalogView: React.FC<WhiteLabelCatalogViewProps> = ({
  platforms,
  onSelect,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<WhiteLabelCategoryKey>('all');
  const [showAgencyGuide, setShowAgencyGuide] = useState(false);

  const counts = useMemo(() => {
    const map: Record<WhiteLabelCategoryKey, number> = {
      all: platforms.length,
      cms: 0,
      crm: 0,
      bot: 0,
      api: 0,
      framework: 0,
      workflow: 0,
      livechat: 0,
      hostfrontend: 0,
      search: 0,
      backend: 0,
      database: 0,
      analytics: 0,
    };
    for (const p of platforms) {
      const cat = WHITE_LABEL_META[p.id]?.category;
      if (cat) map[cat] = (map[cat] || 0) + 1;
    }
    return map;
  }, [platforms]);

  const activeConfig =
    WHITE_LABEL_CATEGORIES_CONFIG.find((c) => c.key === selectedCategory) ||
    WHITE_LABEL_CATEGORIES_CONFIG[0];
  const activeStyle = CATEGORY_STYLES[selectedCategory] || CATEGORY_STYLES.all;
  const ActiveIcon = activeStyle.icon;

  const filteredPlatforms = useMemo(() => {
    if (selectedCategory === 'all') return platforms;
    return platforms.filter((p) => WHITE_LABEL_META[p.id]?.category === selectedCategory);
  }, [platforms, selectedCategory]);

  const badgeMap = useMemo(() => {
    const map: Record<string, { label: string; dotClass: string; textClass: string; title: string }> = {};
    for (const p of platforms) {
      const meta = WHITE_LABEL_META[p.id];
      if (meta) {
        map[p.id] = {
          label: meta.subCategoryLabel,
          dotClass: 'bg-blue-400',
          textClass: 'text-blue-400',
          title: `White Label: ${meta.whiteLabelFeature}`,
        };
      }
    }
    return map;
  }, [platforms]);

  return (
    <div className="space-y-6">
      {/* Category Navigation Strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 space-y-4 shadow-xl">
        <div className="flex flex-wrap gap-2">
          {WHITE_LABEL_CATEGORIES_CONFIG.map((cat) => {
            const style = CATEGORY_STYLES[cat.key];
            const Icon = style.icon;
            const isActive = selectedCategory === cat.key;

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  isActive
                    ? style.activeBtnClass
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

        {/* Active Category Meta & Guide Toggle */}
        <div className="flex items-start justify-between gap-3 pt-2 border-t border-zinc-800/70">
          <div className="flex items-start gap-2.5">
            <ActiveIcon className={`w-4 h-4 mt-0.5 shrink-0 ${activeStyle.accentColor}`} />
            <p className="text-xs text-zinc-400 leading-relaxed max-w-4xl">
              <span className="font-bold text-zinc-200">{activeConfig.label}:</span>{' '}
              {activeConfig.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAgencyGuide(!showAgencyGuide)}
            className="text-[11px] font-semibold text-zinc-400 hover:text-blue-400 flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-blue-500/40 transition-colors cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-blue-400" />
            <span>{showAgencyGuide ? 'Ocultar Guia' : 'Guia White Label'}</span>
          </button>
        </div>

        {/* Expandable Agency & White Label Guide */}
        {showAgencyGuide && (
          <div className="pt-3 border-t border-zinc-800/50 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-blue-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-blue-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Remoção de Marca (De-Branding)</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Substitua logos, cores de tema, favicons, títulos de janelas e modelos de e-mail por marcas próprias da sua agência ou do cliente final.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Domínio & CNAME Próprio</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Hospede em servidores próprios (VPS/Cloud) sob seus subdomínios (ex: app.suaempresa.com.br) com certificados SSL Let's Encrypt automáticos.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-purple-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-purple-400">
                <Sparkles className="w-4 h-4" />
                <span>Monetização & Revenda</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Empacote soluções prontas como produtos SaaS mensais, projetos sob medida de transformação digital ou suporte gerenciado contínuo.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Main Table */}
      <PlatformTable
        platforms={filteredPlatforms}
        onSelect={onSelect}
        metaLabelMap={badgeMap}
      />
    </div>
  );
};
