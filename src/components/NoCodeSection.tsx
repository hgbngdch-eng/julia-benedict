import React, { useState, useMemo } from 'react';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import { Search, ExternalLink, Sparkles, Zap, Cpu, Info, Github, Terminal, Monitor, RefreshCw, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const NoCodeSection: React.FC = () => {
  const [search, setSearch] = useState('');
  const [platformsState, setPlatformsState] = useState(NO_CODE_PLATFORMS);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [lastSync, setLastSync] = useState<string | null>(null);

  const cloudPlatforms = useMemo(() => {
    return platformsState.filter(p => !p.isLocal && (
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, platformsState]);

  const localPlatforms = useMemo(() => {
    return platformsState.filter(p => p.isLocal && (
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, platformsState]);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    const progressInterval = setInterval(() => {
      setSyncProgress(prev => Math.min(95, prev + Math.random() * 10));
    }, 300);

    try {
      const response = await fetch('/api/update-metrics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platforms: platformsState })
      });

      if (!response.ok) throw new Error('Falha na sincronização');

      const data = await response.json();
      setPlatformsState(data.platforms);
      setSyncProgress(100);
      setLastSync(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Erro na sincronização:', error);
      setSyncProgress(100);
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => setIsSyncing(false), 500);
    }
  };

  const PlatformCard = ({ platform }: { platform: typeof platformsState[0] }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group p-6 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 transition-all space-y-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-all" />
      
      <div className="flex items-start justify-between relative">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">{platform.name}</h3>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-500 text-[9px] font-black uppercase tracking-widest border border-zinc-800">
              {platform.category}
            </span>
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border ${
              platform.freeTier === 'Sim' || platform.freeTier === 'Open Source' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
              platform.freeTier === 'Limitado' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
              'bg-red-500/10 text-red-500 border-red-500/20'
            }`}>
              {platform.freeTier === 'Open Source' ? 'Open Source' : `Free Tier: ${platform.freeTier}`}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {platform.repoUrl && (
            <a 
              href={platform.repoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-zinc-900 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"
              title="Ver Repositório"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          <a 
            href={platform.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-zinc-900 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"
            title="Visitar Site"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <p className="text-zinc-400 text-xs leading-relaxed relative">
        {platform.description}
      </p>

      {platform.installTips && (
        <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 space-y-2 relative">
          <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-emerald-500">
            <Terminal className="w-3 h-3" /> Dica de Instalação
          </div>
          <p className="text-[10px] text-zinc-300 font-mono leading-tight">{platform.installTips}</p>
        </div>
      )}

      <div className="space-y-4 relative">
        <div className="space-y-2">
          <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Aplicabilidades</div>
          <div className="text-xs text-zinc-300 font-medium leading-relaxed">{platform.applicabilities}</div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {platform.metrics.map((metric, i) => (
            <div key={i} className="p-2 rounded-xl bg-zinc-900/50 border border-zinc-800/50 space-y-1">
              <div className="text-[8px] font-black uppercase tracking-tighter text-zinc-500 truncate">{metric.label}</div>
              <div className="text-[10px] font-bold text-emerald-500">{metric.value}</div>
            </div>
          ))}
          {(platform as any).githubStars !== undefined && (
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
              <div className="text-[8px] font-black uppercase tracking-tighter text-emerald-500 truncate">GitHub Stars</div>
              <div className="text-[10px] font-bold text-emerald-500">{(platform as any).githubStars.toLocaleString()}</div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {platform.features.map((feature, i) => (
            <span key={i} className="px-2 py-1 rounded-lg bg-black/50 text-zinc-500 text-[9px] font-medium border border-zinc-900">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="w-full space-y-12">
      <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Desenvolvimento No-Code & IA 2026
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
            Explore as melhores ferramentas No-Code com integração de IA para criar aplicações robustas sem escrever uma linha de código. Foco em produtividade, automação e escalabilidade.
          </p>
        </div>
        
        <div className="flex flex-col items-end gap-3 shrink-0">
          {isSyncing ? (
            <div className="w-48 h-10 bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden relative flex items-center px-4">
              <motion.div 
                className="absolute left-0 top-0 bottom-0 bg-emerald-500/20 border-r border-emerald-500/50"
                initial={{ width: 0 }}
                animate={{ width: `${syncProgress}%` }}
              />
              <span className="relative z-10 text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                <RefreshCw className="w-3 h-3 animate-spin" /> Atualizando... {Math.round(syncProgress)}%
              </span>
            </div>
          ) : (
            <button 
              onClick={handleSync}
              className="px-6 py-3 bg-emerald-500 text-zinc-950 rounded-xl text-xs font-bold hover:bg-emerald-400 transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-emerald-500/10"
            >
              <RefreshCw className="w-4 h-4" /> Atualizar Métricas
            </button>
          )}
          {lastSync && !isSyncing && (
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Atualizado às {lastSync}
            </div>
          )}
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar plataforma, categoria ou funcionalidade..."
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cloud No-Code Section */}
      <div className="space-y-8 relative">
        <div className="absolute -left-20 top-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-800" />
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
            <Monitor className="w-4 h-4" /> Cloud No-Code & PaaS
          </h2>
          <div className="h-px flex-1 bg-zinc-800" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cloudPlatforms.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
      </div>

      {/* Local No-Code Section */}
      <div className="space-y-8 relative">
        <div className="absolute -right-20 top-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-800" />
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-emerald-500 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> Local No-Code & Self-Host
          </h2>
          <div className="h-px flex-1 bg-zinc-800" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {localPlatforms.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
      </div>

      <section className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-8 space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-500" /> Por que No-Code em 2026?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-zinc-100">Velocidade de Execução</div>
              <p className="text-zinc-500 text-xs leading-relaxed">Reduza o tempo de desenvolvimento de meses para semanas ou dias, focando no produto e não na infraestrutura.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5 text-blue-500" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-zinc-100">IA Nativa</div>
              <p className="text-zinc-500 text-xs leading-relaxed">A maioria das plataformas modernas já integra LLMs para geração de código, UI e lógica complexa automaticamente.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
