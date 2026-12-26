import React from 'react';
import { useComparison } from './ComparisonContext';
import { X, Sparkles, AlertCircle, Trash2, Cpu, ExternalLink, HardDrive, ShieldAlert, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { Platform, getPlatformCost } from '../types';

interface ComparisonPanelProps {
  onBackToView?: () => void;
  onSelectPlatformDetail?: (platform: Platform) => void;
}

export const ComparisonPanel: React.FC<ComparisonPanelProps> = ({ onBackToView, onSelectPlatformDetail }) => {
  const { selectedPlatforms, toggleCompare, clearCompare, setIsCompareOpen } = useComparison();

  const handleClose = () => {
    setIsCompareOpen(false);
    if (onBackToView) onBackToView();
  };

  const handleSelectDetail = (platform: Platform) => {
    setIsCompareOpen(false);
    if (onSelectPlatformDetail) {
      onSelectPlatformDetail(platform);
    }
  };

  if (selectedPlatforms.length === 0) {
    return (
      <div className="bg-zinc-950/40 border border-zinc-800 rounded-3xl p-8 text-center space-y-6 max-w-2xl mx-auto my-12">
        <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto border border-zinc-800">
          <AlertCircle className="w-8 h-8 text-zinc-500" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-zinc-100">Nenhuma plataforma selecionada</h3>
          <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
            Navegue pelas tabelas ou cards de IA e clique no botão de comparação (<Zap className="w-3.5 h-3.5 inline text-emerald-500" />) para adicionar até 3 ferramentas e contrastá-las lado a lado.
          </p>
        </div>
        <button
          onClick={handleClose}
          className="px-6 py-2.5 bg-emerald-500 text-zinc-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all active:scale-95"
        >
          Voltar às Plataformas
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Comparison Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
            <Zap className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-zinc-100 uppercase tracking-tighter">Comparação Lateral</h2>
            <p className="text-xs text-zinc-500 font-medium">Contraste especificações, hardware e métricas em tempo real ({selectedPlatforms.length}/3)</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={clearCompare}
            className="px-4 py-2 bg-zinc-900/50 hover:bg-red-500/10 hover:text-red-400 text-zinc-400 border border-zinc-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Limpar Comparação
          </button>
          <button
            onClick={handleClose}
            className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2"
          >
            Fechar Comparação
          </button>
        </div>
      </div>

      {selectedPlatforms.length < 2 && (
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-3 text-amber-500 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Dica: Selecione mais uma plataforma (máximo 3) para habilitar uma comparação comparativa rica lado a lado.</span>
        </div>
      )}

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Specification Labels (Desktop Only) */}
        <div className="hidden md:block md:col-span-3 space-y-12 pr-4 sticky top-24 pt-6">
          <div className="h-44 flex flex-col justify-end pb-4 border-b border-zinc-800/60">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Identificação</span>
          </div>
          
          <div className="space-y-20">
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Hardware Mínimo</span>
              <p className="text-[11px] text-zinc-600 mt-1">Requisitos para boot inicial em homelab.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Hardware Recomendado</span>
              <p className="text-[11px] text-zinc-600 mt-1">Garante estabilidade sob múltiplos usuários.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Foco Estratégico</span>
              <p className="text-[11px] text-zinc-600 mt-1">Principal direcionamento e propósito.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Público-Alvo</span>
              <p className="text-[11px] text-zinc-600 mt-1">Adequação técnica de perfil.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Principais Vantagens</span>
              <p className="text-[11px] text-zinc-600 mt-1">Pontos fortes da arquitetura.</p>
            </div>
            <div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">Métricas & Escoragem</span>
              <p className="text-[11px] text-zinc-600 mt-1">Distribuição de aplicabilidade do motor.</p>
            </div>
          </div>
        </div>

        {/* Selected Platforms Columns */}
        <div className={`col-span-12 md:col-span-9 grid grid-cols-1 ${selectedPlatforms.length === 1 ? 'sm:grid-cols-1' : selectedPlatforms.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-6`}>
          {selectedPlatforms.map((platform) => {
            const cost = getPlatformCost(platform);
            
            return (
              <div 
                key={platform.id} 
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 relative space-y-8 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300"
              >
                {/* Remove button */}
                <button
                  onClick={() => toggleCompare(platform)}
                  className="absolute top-4 right-4 p-2 bg-zinc-900 hover:bg-red-500/20 text-zinc-500 hover:text-red-400 rounded-xl transition-all"
                  title="Remover"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-8">
                  {/* Identification Card */}
                  <div className="h-32 flex flex-col justify-between border-b border-zinc-800 pb-4">
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono font-bold uppercase text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded w-fit">
                        Posição #{platform.position}
                      </span>
                      <h3 className="text-xl font-black text-zinc-100 tracking-tight leading-none mt-1">
                        {platform.name}
                      </h3>
                      <p className="text-xs text-zinc-500 font-medium line-clamp-2">{platform.focus}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border ${
                        cost === 'Grátis' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        cost === 'Freemium' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                        'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {cost}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${
                        platform.difficulty === 'Muito fácil' || platform.difficulty === 'Fácil' ? 'bg-emerald-500/10 text-emerald-400' :
                        platform.difficulty === 'Médio' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {platform.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Hardware Mínimo (Mobile Label fallback + Data) */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Hardware Mínimo</span>
                    <div className="bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-2xl flex items-center gap-3">
                      <Cpu className="w-5 h-5 text-zinc-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-zinc-200">{platform.hardwareMin || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Hardware Recomendado */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Hardware Recomendado</span>
                    <div className="bg-zinc-900/30 border border-zinc-800/40 p-4 rounded-2xl flex items-center gap-3">
                      <HardDrive className="w-5 h-5 text-zinc-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-zinc-200">{platform.hardwareRec || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Foco Estratégico */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Foco Estratégico</span>
                    <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-900/10 p-3 rounded-xl border border-zinc-900">
                      {platform.focus}
                    </p>
                  </div>

                  {/* Público-Alvo */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Público-Alvo</span>
                    <p className="text-xs text-zinc-400 font-medium">
                      {platform.targetAudience}
                    </p>
                  </div>

                  {/* Principais Vantagens */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Principais Vantagens</span>
                    <div className="space-y-2">
                      {Array.isArray(platform.advantages) ? (
                        platform.advantages.slice(0, 3).map((adv, idx) => {
                          const title = typeof adv === 'string' ? adv : adv.tag;
                          const detail = typeof adv === 'string' ? '' : adv.explanation;
                          return (
                            <div key={idx} className="bg-black/30 p-3 rounded-xl border border-zinc-900 text-left">
                              <span className="text-xs font-bold text-zinc-300 block">{title}</span>
                              {detail && <span className="text-[10px] text-zinc-500 block mt-1 leading-normal">{detail}</span>}
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {platform.advantages}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest block md:hidden">Métricas & Escoragem</span>
                    
                    {platform.applicabilityMetrics ? (
                      <div className="space-y-2.5 bg-black/40 p-4 rounded-2xl border border-zinc-900">
                        <div>
                          <div className="flex justify-between text-[10px] font-bold text-zinc-400 mb-1">
                            <span>Enterprise Ready</span>
                            <span>{platform.applicabilityMetrics.enterpriseReady}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${platform.applicabilityMetrics.enterpriseReady}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] font-bold text-zinc-400 mb-1">
                            <span>Uso Pessoal / Homelab</span>
                            <span>{platform.applicabilityMetrics.personalUse}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500" style={{ width: `${platform.applicabilityMetrics.personalUse}%` }} />
                          </div>
                        </div>
                      </div>
                    ) : platform.metrics ? (
                      <div className="space-y-2 bg-black/40 p-4 rounded-2xl border border-zinc-900 font-mono text-[11px] text-zinc-400">
                        {platform.metrics.tokensPerSec && (
                          <div className="flex justify-between">
                            <span>Velocidade:</span>
                            <span className="text-emerald-400 font-bold">{platform.metrics.tokensPerSec}</span>
                          </div>
                        )}
                        {platform.metrics.vramUsage && (
                          <div className="flex justify-between">
                            <span>Uso VRAM:</span>
                            <span className="text-cyan-400 font-bold">{platform.metrics.vramUsage}</span>
                          </div>
                        )}
                        {platform.metrics.latency && (
                          <div className="flex justify-between">
                            <span>Latência:</span>
                            <span className="text-amber-400 font-bold">{platform.metrics.latency}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-500 italic block p-3 bg-black/20 rounded-xl border border-zinc-900">Nenhuma métrica detalhada cadastrada.</span>
                    )}
                  </div>
                </div>

                {/* Card Action to details */}
                <button
                  onClick={() => handleSelectDetail(platform)}
                  className="w-full mt-6 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  Ver Painel Completo <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
