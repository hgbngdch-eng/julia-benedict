import React, { useState, useMemo, useEffect } from 'react';
import { Platform, getPlatformCost } from '../types';
import { Search, Github, Download, Terminal, Cpu, HardDrive, Layers, User, ChevronRight, ChevronDown, RefreshCw, CheckCircle2, BookOpen, List, Command, Zap, Gauge, Star, GitCompare, Wifi, WifiOff, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PlatformDetail } from './PlatformDetail';
import { HardwareGuide } from './HardwareGuide';
import { useFavorites } from './FavoritesContext';
import { useComparison } from './ComparisonContext';
import { offlineCache } from '../lib/offlineCache';
import { PlatformThumbnail, getPlatformVideos } from './PlatformThumbnail';

interface PlatformMetaLabel {
  label: string;
  dotClass: string;
  textClass: string;
  title?: string;
}

interface PlatformTableProps {
  platforms: Platform[];
  onSelect?: (platform: Platform) => void;
  metaLabelMap?: Record<string, PlatformMetaLabel>;
}

export const PlatformTable: React.FC<PlatformTableProps> = ({ platforms, onSelect, metaLabelMap }) => {
  const [search, setSearch] = useState('');
  const [costFilter, setCostFilter] = useState<'all' | 'Grátis' | 'Freemium' | 'Pago'>('all');
  const [platformsState, setPlatformsState] = useState<Platform[]>(platforms);
  const [internalSelectedPlatform, setInternalSelectedPlatform] = useState<Platform | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [showHardwareGuide, setShowHardwareGuide] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toggleCompare, isInCompare } = useComparison();
  const [density, setDensity] = useState<'compact' | 'comfortable'>(() => {
    return (localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable') || 'comfortable';
  });
  const [isOnline, setIsOnline] = useState(() => offlineCache.isOnline());

  const cacheKey = useMemo(() => {
    if (!platforms || platforms.length === 0) return 'empty_platforms';
    return `platforms_list_${platforms[0].id}_${platforms.length}`;
  }, [platforms]);

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable';
      if (stored) setDensity(stored);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const unsubscribe = offlineCache.onConnectivityChange((status) => {
      setIsOnline(status);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setPlatformsState(platforms || []);
  }, [platforms]);

  useEffect(() => {
    let active = true;
    const loadCache = async () => {
      if (!platforms || platforms.length === 0) return;
      const cached = await offlineCache.getCachedPlatformsList<Platform>(cacheKey, platforms);
      if (active && Array.isArray(cached) && cached.length > 0) {
        const freshMap = new Map(platforms.map((item) => [item.id, item]));
        const merged = cached.map((item) => {
          const fresh = freshMap.get(item.id);
          if (!fresh) return item;
          return {
            ...item,
            ...fresh,
            metrics: item.metrics ?? fresh.metrics,
          };
        });
        setPlatformsState(merged);
        const savedSyncTime = offlineCache.getSyncTime(cacheKey);
        if (savedSyncTime) {
          setLastSync(savedSyncTime);
        }
      }
    };
    loadCache();
    return () => {
      active = false;
    };
  }, [platforms, cacheKey]);

  const selectedPlatform = onSelect ? null : internalSelectedPlatform;

  const handlePlatformSelect = (platform: Platform) => {
    if (!platform) return;
    if (onSelect) {
      onSelect(platform);
    } else {
      setInternalSelectedPlatform(platform);
    }
  };

  const filteredPlatforms = useMemo(() => {
    const list = Array.isArray(platformsState) ? platformsState : [];
    return list.filter(p => {
      if (!p || typeof p !== 'object' || !p.name) return false;
      const matchesSearch = 
        (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (p.focus || '').toLowerCase().includes(search.toLowerCase()) ||
        (p.targetAudience || '').toLowerCase().includes(search.toLowerCase()) ||
        (Array.isArray(p.subcategories) ? p.subcategories.some(s => (s || '').toLowerCase().includes(search.toLowerCase())) : false);
      
      if (costFilter === 'all') return matchesSearch;
      return matchesSearch && getPlatformCost(p) === costFilter;
    });
  }, [search, platformsState, costFilter]);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    // Simulação de progresso visual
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
      
      const syncTime = new Date().toLocaleTimeString();
      setLastSync(syncTime);
      
      // Save updated data to cache
      await offlineCache.cachePlatformsList(cacheKey, data.platforms);
    } catch (error) {
      console.error('Erro na sincronização:', error);
      // Em caso de falha de conexão ou erro no servidor, o progresso vai a 100
      // e mantemos os dados offline locais ativos sem quebrar o app
      setSyncProgress(100);
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => setIsSyncing(false), 500);
    }
  };

  if (onSelect ? false : internalSelectedPlatform) {
    return (
      <PlatformDetail 
        platform={internalSelectedPlatform!} 
        onBack={() => setInternalSelectedPlatform(null)} 
      />
    );
  }

  return (
    <div className="w-full space-y-8">
      {/* Search and Sync Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-2xl">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por nome, foco, público ou subcategoria..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Badge de status offline/online */}
          <div className={`px-3 py-2 rounded-xl border text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 h-10 ${
            isOnline 
              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
              : 'bg-amber-500/10 text-amber-500 border-amber-500/20 animate-pulse'
          }`}>
            {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-500" /> : <WifiOff className="w-3.5 h-3.5 text-amber-500" />}
            <span>{isOnline ? 'Conectado' : 'Modo Offline (Cache)'}</span>
          </div>

          <button 
            onClick={() => setShowHardwareGuide(true)}
            className="flex-1 md:w-auto px-6 py-3 bg-zinc-900 text-zinc-100 border border-zinc-800 rounded-xl text-xs font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 active:scale-95 h-10"
          >
            <Cpu className="w-4 h-4 text-emerald-500" /> Guia de Hardware
          </button>

          {isSyncing ? (
            <div className="flex-1 md:w-48 h-10 bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden relative flex items-center px-4">
              <motion.div 
                className="absolute left-0 top-0 bottom-0 bg-emerald-500/20 border-r border-emerald-500/50"
                initial={{ width: 0 }}
                animate={{ width: `${syncProgress}%` }}
              />
              <span className="relative z-10 text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                <RefreshCw className="w-3 h-3 animate-spin" /> Sincronizando... {Math.round(syncProgress)}%
              </span>
            </div>
          ) : (
            <button 
              onClick={handleSync}
              disabled={!isOnline}
              className={`flex-1 md:w-auto px-6 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 h-10 shadow-lg ${
                isOnline 
                  ? 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-emerald-500/10 cursor-pointer' 
                  : 'bg-zinc-850 text-zinc-500 border border-zinc-800 cursor-not-allowed'
              }`}
              title={isOnline ? 'Sincronizar dados em tempo real' : 'Sincronização desabilitada em modo offline'}
            >
              <RefreshCw className="w-4 h-4" /> Sincronizar Repositórios
            </button>
          )}
          
          {lastSync && !isSyncing && (
            <div className="hidden lg:flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Cache Sincronizado às {lastSync}
            </div>
          )}
        </div>
      </div>

      {/* Cost Filters and Density Selector */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between p-3 bg-zinc-950 rounded-2xl border border-zinc-800 shadow-xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-zinc-500" /> Custo Estimado:
          </span>
          {(['all', 'Grátis', 'Freemium', 'Pago'] as const).map((cost) => (
            <button
              key={cost}
              onClick={() => setCostFilter(cost)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                costFilter === cost
                  ? 'bg-emerald-500 text-zinc-950 font-black shadow-md shadow-emerald-500/10'
                  : 'bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
              }`}
            >
              {cost === 'all' ? 'Todos' : cost}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 border-zinc-850 pt-3 lg:pt-0">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
            <List className="w-3.5 h-3.5 text-zinc-500" /> Densidade:
          </span>
          <div className="flex bg-zinc-900/50 rounded-xl p-1 border border-zinc-800">
            <button
              onClick={() => {
                setDensity('compact');
                localStorage.setItem('chimera_table_density', 'compact');
                // Trigger event to notify other tables in real time
                window.dispatchEvent(new Event('storage'));
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                density === 'compact'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Compacto
            </button>
            <button
              onClick={() => {
                setDensity('comfortable');
                localStorage.setItem('chimera_table_density', 'comfortable');
                // Trigger event to notify other tables in real time
                window.dispatchEvent(new Event('storage'));
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                density === 'comfortable'
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Confortável
            </button>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className={`grid grid-cols-[44px_1.5fr_1.6fr_0.9fr_0.95fr_1fr_152px] gap-4 ${density === 'compact' ? 'p-3' : 'p-5'} border-b border-zinc-800 bg-zinc-900/50 text-[11px] uppercase tracking-widest font-black text-zinc-500`}>
          <div className="text-center">Pos</div>
          <div>Plataforma</div>
          <div>Foco Estratégico</div>
          <div>Custo</div>
          <div>Dificuldade</div>
          <div>{platforms[0]?.applicabilityMetrics ? 'Aplicabilidade' : 'Hardware'}</div>
          <div className="text-right pr-2">Ações</div>
        </div>

        <div className="divide-y divide-zinc-800/50">
          {filteredPlatforms.map((platform) => {
            const firstVideo = getPlatformVideos(platform)[0];
            return (
            <div key={platform.id} className="group">
              <div 
                onClick={() => handlePlatformSelect(platform)}
                className={`grid grid-cols-[44px_1.5fr_1.6fr_0.9fr_0.95fr_1fr_152px] gap-4 ${density === 'compact' ? 'py-2.5 px-3' : 'p-5'} items-center hover:bg-zinc-900/50 cursor-pointer transition-all`}
              >
                <div className="text-center font-mono text-zinc-500 text-xs font-bold">{platform.position}</div>
                <div className="font-bold text-zinc-100 flex items-center gap-3 text-sm min-w-0">
                  <PlatformThumbnail platform={platform} />
                  <div className="min-w-0">
                    <div className="truncate">{platform.name}</div>
                    {metaLabelMap?.[platform.id] && (
                      <div
                        className={`flex items-center gap-1 text-[10px] font-semibold tracking-tight mt-0.5 ${metaLabelMap[platform.id].textClass}`}
                        title={metaLabelMap[platform.id].title}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${metaLabelMap[platform.id].dotClass}`} />
                        <span className="truncate">{metaLabelMap[platform.id].label}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-zinc-400 text-sm font-medium truncate">{platform.focus}</div>
                <div>
                  {(() => {
                    const cost = getPlatformCost(platform);
                    return (
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter border ${
                        cost === 'Grátis' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        cost === 'Freemium' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                        'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {cost}
                      </span>
                    );
                  })()}
                </div>
                <div>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                    platform.difficulty === 'Muito fácil' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                    platform.difficulty === 'Fácil' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' :
                    platform.difficulty === 'Médio' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                    'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}>
                    {platform.difficulty}
                  </span>
                </div>
                <div className="text-zinc-500 text-[11px] font-mono font-medium truncate">
                  {platform.applicabilityMetrics ? (
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-12 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500" 
                          style={{ width: `${platform.applicabilityMetrics.enterpriseReady}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-bold text-zinc-400">{platform.applicabilityMetrics.enterpriseReady}% Ent.</span>
                    </div>
                  ) : (
                    platform.hardwareMin.split('/')[0]
                  )}
                </div>
                <div className="flex justify-end items-center gap-1">
                  {firstVideo && (
                    <a
                      href={firstVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-colors relative z-10"
                      title={`Ver vídeos: ${platform.name}`}
                      aria-label={`Ver vídeos: ${platform.name}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </a>
                  )}
                  {platform.downloadUrl && (
                    <a
                      href={platform.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 hover:bg-emerald-500/20 text-emerald-500 hover:text-emerald-400 rounded-lg transition-colors relative z-10"
                      title={`Download direto: ${platform.name}`}
                      aria-label={`Download direto: ${platform.name}`}
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCompare(platform);
                    }}
                    className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors group/compare relative z-10"
                    title={isInCompare(platform.id) ? 'Remover da Comparação' : 'Comparar Lado a Lado'}
                  >
                    <GitCompare className={`w-4 h-4 transition-all ${isInCompare(platform.id) ? 'text-emerald-500 scale-110' : 'text-zinc-600 group-hover/compare:text-zinc-400'}`} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(platform.id, platform.name);
                    }}
                    className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors group/fav relative z-10"
                    title={isFavorite(platform.id) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
                  >
                    <Star className={`w-4 h-4 transition-all ${isFavorite(platform.id) ? 'text-amber-500 fill-amber-500 scale-110' : 'text-zinc-600 group-hover/fav:text-zinc-400'}`} />
                  </button>
                  <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showHardwareGuide && (
          <HardwareGuide 
            onClose={() => setShowHardwareGuide(false)} 
            platforms={platforms}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
