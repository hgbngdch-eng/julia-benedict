import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Cpu,
  HardDrive,
  Layers,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Download,
  Sparkles,
  CheckCircle2,
  XCircle,
  Workflow,
  Server,
  Gauge,
  AlertCircle
} from 'lucide-react';
import { ModelDetailProfile, HardwareTierEstimate } from '../lib/modelProfile';

interface ModelDetailViewProps {
  profile: ModelDetailProfile;
  onBack: () => void;
  onSelectEngineRunner?: (engineName: string) => void;
}

function getVerdictStyle(verdict: HardwareTierEstimate['verdict']): string {
  switch (verdict) {
    case 'Ideal':
      return 'text-emerald-400';
    case 'Viável':
      return 'text-amber-400';
    case 'Lento':
      return 'text-orange-400';
    default:
      return 'text-zinc-500';
  }
}

function getDownloadLabelClass(kind: string): string {
  switch (kind) {
    case 'huggingface':
      return 'border-amber-500/30 hover:border-amber-500/60';
    case 'ollama':
      return 'border-emerald-500/30 hover:border-emerald-500/60';
    case 'github':
    case 'official':
      return 'border-sky-500/30 hover:border-sky-500/60';
    default:
      return 'border-zinc-800 hover:border-zinc-600';
  }
}

export const ModelDetailView: React.FC<ModelDetailViewProps> = ({
  profile,
  onBack,
  onSelectEngineRunner
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const primaryDownload = profile.downloads[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto selection:bg-emerald-500/30"
    >
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-20 bg-[#050505]/95 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao catálogo
          </button>

          <div className="hidden md:flex items-center gap-2 min-w-0 text-xs text-zinc-500">
            <span className="truncate font-medium text-zinc-200">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{profile.category}</span>
          </div>

          {primaryDownload && (
            <a
              href={primaryDownload.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download da família
            </a>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-12 pb-24">
        {/* Hero */}
        <section className="space-y-6 border-b border-zinc-800 pb-10">
          <div className="space-y-3 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="text-emerald-400 font-medium">{profile.publisher}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.category}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.releaseDate}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.license}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100 leading-tight">
              {profile.name}
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
              {profile.description}
            </p>
          </div>

          {/* Quick Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-zinc-900 tabular-nums">
            <div>
              <div className="text-xs text-zinc-500">Parâmetros</div>
              <div className="text-lg font-bold text-zinc-100 font-mono mt-1">
                {profile.parametersLabel}
              </div>
              {profile.activeParametersLabel && (
                <div className="text-xs text-emerald-400 mt-0.5">{profile.activeParametersLabel}</div>
              )}
            </div>
            <div>
              <div className="text-xs text-zinc-500">Memória base (Q4 / Nativo)</div>
              <div className="text-lg font-bold text-zinc-100 font-mono mt-1">
                {profile.memorySummary.weightsLow}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">{profile.memorySummary.hybridLabel}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Janela de contexto</div>
              <div className="text-lg font-bold text-zinc-100 font-mono mt-1">
                {profile.contextWindow}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">{profile.modalityLabel}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Motores compatíveis</div>
              <div className="text-lg font-bold text-zinc-100 font-mono mt-1">
                {profile.compatibleEngines.length}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5 truncate">
                {profile.compatibleEngines.slice(0, 3).join(' · ')}
              </div>
            </div>
          </div>

          {/* Quick Commands */}
          {profile.commands.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2">
              {profile.commands.map((cmd, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                      {cmd.title}
                    </span>
                    <button
                      onClick={() => handleCopy(cmd.command, `cmd-${idx}`)}
                      className="text-zinc-400 hover:text-emerald-400 inline-flex items-center gap-1 transition-colors"
                    >
                      {copiedKey === `cmd-${idx}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copiar
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11px] sm:text-xs font-mono text-emerald-400 whitespace-pre-wrap break-all leading-relaxed bg-black/70 border border-zinc-900 rounded-lg p-2.5">
                    {cmd.command}
                  </pre>
                </div>
              ))}
            </div>
          )}

          {profile.systemPromptTip && (
            <div className="text-xs text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 leading-relaxed">
              <span className="font-semibold text-emerald-400">Dica de system prompt: </span>
              {profile.systemPromptTip}
            </div>
          )}
        </section>

        {/* Specs + Features */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-500" />
              Características técnicas & especificações
            </h2>
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl divide-y divide-zinc-900">
              {profile.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs"
                >
                  <div className="sm:col-span-4 text-zinc-500 font-medium">{spec.label}</div>
                  <div className="sm:col-span-8 text-zinc-200 font-mono break-words">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              Recursos & capacidades
            </h2>
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              {profile.features.map((f, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  {f.active ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                  )}
                  <span className={f.active ? 'text-zinc-200' : 'text-zinc-600'}>{f.label}</span>
                </div>
              ))}
            </div>

            {profile.bestFor.length > 0 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-semibold text-zinc-400">Destaques / Melhor para</div>
                <div className="text-xs text-zinc-300 leading-relaxed">
                  {profile.bestFor.join(' · ')}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Memory in use (RAM / VRAM) */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-emerald-500" />
              RAM e VRAM em uso (pesos + contexto + overhead)
            </h2>
            <p className="text-xs text-zinc-500 max-w-3xl">
              {profile.memorySummary.hybridNotes}
            </p>
          </div>

          <div className="overflow-x-auto bg-zinc-950 border border-zinc-800 rounded-2xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
                  <th className="py-3 px-4 font-semibold">Componente</th>
                  <th className="py-3 px-4 font-semibold">VRAM (GPU)</th>
                  <th className="py-3 px-4 font-semibold">RAM (Sistema / Híbrido)</th>
                  <th className="py-3 px-4 font-semibold">Observação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 text-zinc-300 tabular-nums">
                {profile.memorySummary.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-900/40 transition-colors">
                    <td className="py-3 px-4 font-medium text-zinc-100">{row.label}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400 whitespace-nowrap">{row.vram}</td>
                    <td className="py-3 px-4 font-mono text-zinc-300 whitespace-nowrap">{row.ram}</td>
                    <td className="py-3 px-4 text-zinc-400 leading-relaxed">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 text-xs text-zinc-500">
            <p className="flex-1">{profile.memorySummary.kvCacheNote}</p>
            <p className="flex-1">{profile.memorySummary.overheadNote}</p>
          </div>
        </section>

        {/* Hardware Estimates: Modesto -> High-End */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-emerald-500" />
              Estimativas de hardware (Modesto → High-End)
            </h2>
            <p className="text-xs text-zinc-500 max-w-3xl">
              Métricas estimadas aproximadas considerando largura de banda típica de memória, quantização recomendada e overhead de sistema. Resultados reais variam conforme driver, CPU, DDR4/DDR5, tamanho do prompt e versão do motor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {profile.hardwareTiers.map((tier) => (
              <div
                key={tier.tier}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-zinc-100 uppercase tracking-wide">{tier.tier}</span>
                    <span className={`font-semibold ${getVerdictStyle(tier.verdict)}`}>
                      {tier.verdict}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-300 font-medium leading-snug">{tier.label}</div>
                  <div className="text-[11px] text-zinc-500">{tier.exampleHardware}</div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-zinc-900 text-xs tabular-nums">
                  <div>
                    <div className="text-zinc-500">Métrica estimada</div>
                    <div className="font-mono text-emerald-400 font-semibold mt-0.5">
                      {tier.estimatedMetric}
                    </div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Formato / Quantização</div>
                    <div className="font-mono text-zinc-200 mt-0.5">{tier.recommendedFormat}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Alocação VRAM / RAM</div>
                    <div className="font-mono text-zinc-300 mt-0.5">{tier.memoryAllocation}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Contexto prático</div>
                    <div className="text-zinc-300 mt-0.5">{tier.contextCeiling}</div>
                  </div>
                </div>

                <p className="text-[11px] text-zinc-500 leading-relaxed pt-3 border-t border-zinc-900">
                  {tier.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Compatible Engines */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-500" />
            Motores de inferência compatíveis
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.compatibleEngines.map((eng) => (
              <button
                key={eng}
                onClick={() => onSelectEngineRunner && onSelectEngineRunner(eng)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  onSelectEngineRunner
                    ? 'bg-zinc-950 hover:bg-zinc-900 border-zinc-800 hover:border-emerald-500/50 text-zinc-200 cursor-pointer'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-200 cursor-default'
                }`}
              >
                {eng}
              </button>
            ))}
          </div>
        </section>

        {/* Productive Scenarios */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Workflow className="w-4 h-4 text-emerald-500" />
            Cenários produtivos recomendados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {profile.scenarios.map((sc, idx) => (
              <div
                key={idx}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-100 leading-snug">{sc.title}</h3>
                  <span className={`text-[11px] font-medium shrink-0 ${sc.fit === 'Excelente' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {sc.fit}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{sc.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stacks */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-500" />
            Stacks que podem ser empregadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.stacks.map((st, idx) => (
              <div
                key={idx}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-3"
              >
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-zinc-100">{st.name}</h3>
                  <div className="text-xs font-mono text-emerald-400">{st.components}</div>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{st.whenToUse}</p>
                <div className="text-[11px] font-mono text-zinc-300 bg-black/70 border border-zinc-900 rounded-lg px-3 py-2 break-words">
                  {st.commandOrHint}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Download links for the model family */}
        <section className="space-y-4 pt-4 border-t border-zinc-900">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Download className="w-4 h-4 text-emerald-500" />
            Links de download da família & quantizações
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {profile.downloads.map((dl, idx) => (
              <a
                key={idx}
                href={dl.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-zinc-950 border rounded-2xl p-4 flex items-start justify-between gap-3 transition-colors group ${getDownloadLabelClass(dl.kind)}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors leading-snug">
                    {dl.label}
                  </div>
                  <div className="text-xs text-zinc-500 truncate">{dl.subtitle}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 shrink-0 mt-0.5 transition-colors" />
              </a>
            ))}
          </div>
        </section>

        {profile.caveat && (
          <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex items-start gap-3 text-xs text-zinc-400 leading-relaxed">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>{profile.caveat}</p>
          </section>
        )}
      </main>
    </motion.div>
  );
};
