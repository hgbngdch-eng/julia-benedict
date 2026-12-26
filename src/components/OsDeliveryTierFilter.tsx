import React from 'react';
import { Box, SlidersHorizontal, PackageCheck, Layers } from 'lucide-react';
import { Platform } from '../types';
import {
  OsDeliveryTier,
  OS_TIER_DEFINITIONS,
  getOsDeliveryTier,
} from '../osDeliveryTier';

export type OsTierFilterKey = 'all' | OsDeliveryTier;

interface OsDeliveryTierFilterProps {
  platforms: Platform[];
  selectedTier: OsTierFilterKey;
  onChange: (tier: OsTierFilterKey) => void;
  contextHint?: string;
}

const TIER_ICONS: Record<OsDeliveryTier, React.FC<{ className?: string }>> = {
  pure: Box,
  enhanced: SlidersHorizontal,
  turnkey: PackageCheck,
};

export const OsDeliveryTierFilter: React.FC<OsDeliveryTierFilterProps> = ({
  platforms,
  selectedTier,
  onChange,
  contextHint,
}) => {
  const counts: Record<OsTierFilterKey, number> = {
    all: platforms.length,
    pure: 0,
    enhanced: 0,
    turnkey: 0,
  };

  for (const p of platforms) {
    const info = getOsDeliveryTier(p.id);
    if (info) counts[info.tier] += 1;
  }

  const orderedTiers: OsDeliveryTier[] = ['pure', 'enhanced', 'turnkey'];
  const activeDef = selectedTier === 'all' ? undefined : OS_TIER_DEFINITIONS[selectedTier];

  return (
    <div className="pt-3 border-t border-zinc-800/70 space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-zinc-500 shrink-0">
          <Layers className="w-3.5 h-3.5" />
          <span>Nível de Entrega:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChange('all')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border cursor-pointer ${
              selectedTier === 'all'
                ? 'bg-zinc-200 text-zinc-950 border-zinc-200'
                : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
            }`}
          >
            <span>Todos os níveis</span>
            <span
              className={`font-mono text-[10px] px-1 py-0.5 rounded ${
                selectedTier === 'all' ? 'bg-black/15 text-zinc-900' : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              {counts.all}
            </span>
          </button>

          {orderedTiers.map((tierKey) => {
            const def = OS_TIER_DEFINITIONS[tierKey];
            const Icon = TIER_ICONS[tierKey];
            const isActive = selectedTier === tierKey;
            const count = counts[tierKey];

            return (
              <button
                key={tierKey}
                type="button"
                onClick={() => onChange(tierKey)}
                disabled={count === 0 && !isActive}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${
                  isActive
                    ? `${def.activeBtnClass} cursor-pointer`
                    : count === 0
                      ? 'bg-zinc-950 text-zinc-600 border-zinc-900 cursor-not-allowed opacity-60'
                      : 'bg-zinc-900/60 text-zinc-300 border-zinc-800 hover:border-zinc-700 cursor-pointer'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActive ? 'bg-zinc-950/70' : def.dotClass
                  }`}
                />
                <Icon className="w-3 h-3 shrink-0" />
                <span>{def.label}</span>
                <span
                  className={`font-mono text-[10px] px-1 py-0.5 rounded ${
                    isActive ? 'bg-black/15 text-zinc-900' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[11px] text-zinc-400 leading-relaxed pl-0.5">
        {activeDef ? (
          <>
            <span className={`font-bold ${activeDef.textClass}`}>{activeDef.label}:</span>{' '}
            {activeDef.description}
          </>
        ) : (
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <strong className="text-zinc-300 font-semibold">Puro / Base</strong> — controle total do zero
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <strong className="text-zinc-300 font-semibold">Melhorias / Drivers</strong> — base flexível com tuning e drivers prontos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <strong className="text-zinc-300 font-semibold">Turnkey</strong> — sistema completo pronto para a carga final
            </span>
          </span>
        )}
        {contextHint && (
          <span className="block mt-1 text-zinc-500 italic">{contextHint}</span>
        )}
      </p>
    </div>
  );
};

export function buildOsTierBadgeMap(platforms: Platform[]): Record<string, { label: string; dotClass: string; textClass: string; title: string }> {
  const map: Record<string, { label: string; dotClass: string; textClass: string; title: string }> = {};
  for (const p of platforms) {
    const info = getOsDeliveryTier(p.id);
    if (!info) continue;
    map[p.id] = {
      label: info.shortLabel,
      dotClass: info.dotClass,
      textClass: info.textClass,
      title: `${info.label}: ${info.rationale}`,
    };
  }
  return map;
}
