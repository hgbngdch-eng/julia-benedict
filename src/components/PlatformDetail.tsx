import React from 'react';
import { Platform } from '../types';
import { ArrowLeft, Github, Download, Cpu, HardDrive, Database, Terminal, Copy, Check, ExternalLink, Sparkles, Shield, Zap, Layout, Users, List, Command, BookOpen, Layers, ChevronDown, Youtube, MousePointer2, GitBranch, FileUp, Server, Monitor, Gauge, Power, LayoutDashboard, Tag, Code2, Bot, ShieldAlert, ShieldCheck, PackageCheck, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HardwareGuide } from './HardwareGuide';
import { TerminalPanel } from './TerminalPanel';
import { PromptEngineeringPanel } from './PromptEngineeringPanel';

import { HardwareSimulator } from './HardwareSimulator';
import { PlatformHeroBanner, PlatformVideoGallery, getPlatformVideos } from './PlatformThumbnail';
import { useServerFleet, VaultSector } from './ServerFleetContext';
import { useToast } from './Toast';

interface PlatformDetailProps {
  platform: Platform;
  onBack: () => void;
}

import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from '../data';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS, AI_OS_META } from '../aiOsData';
import { APP_HOSTS_PLATFORMS, APP_HOST_META } from '../appHostsData';
import { AGENT_PLATFORMS, AGENT_META } from '../agentsData';
import { OSINT_PLATFORMS, OSINT_META } from '../osintData';
import { WHITE_LABEL_META } from '../whiteLabelData';
import { getOsDeliveryTier } from '../osDeliveryTier';

export const PlatformDetail: React.FC<PlatformDetailProps> = ({ platform, onBack }) => {
  const isLLM = LLM_PLATFORMS.some(p => p.id === platform.id);
  const isWhiteLabel = WHITE_LABEL_PLATFORMS.some(p => p.id === platform.id);
  const wlMeta = isWhiteLabel ? WHITE_LABEL_META[platform.id] : undefined;
  const isIntelligentTable = PLATFORMS.some(p => p.id === platform.id);
  const isStack = STACK_PLATFORMS.some(p => p.id === platform.id);
  const isAppHost = APP_HOSTS_PLATFORMS.some(p => p.id === platform.id);
  const appHostMeta = isAppHost ? APP_HOST_META[platform.id] : undefined;
  const isAiOs = AI_OS_PLATFORMS.some(p => p.id === platform.id);
  const aiOsMeta = isAiOs ? AI_OS_META[platform.id] : undefined;
  const isAgent = AGENT_PLATFORMS.some(p => p.id === platform.id);
  const agentMeta = isAgent ? AGENT_META[platform.id] : undefined;
  const isOsint = OSINT_PLATFORMS.some(p => p.id === platform.id);
  const osintMeta = isOsint ? OSINT_META[platform.id] : undefined;
  const isOsEntry = !isAppHost && !isAiOs && Boolean(platform.visualCategory?.startsWith('os-'));
  const isDistro = !isAppHost && !isAiOs && (isOsEntry || DISTRO_PLATFORMS.some(p => p.id === platform.id));
  const isVirt = !isAppHost && !isAiOs && !isOsEntry && VIRTUALIZATION_PLATFORMS.some(p => p.id === platform.id);
  const osTierInfo = !isVirt ? getOsDeliveryTier(platform.id) : undefined;

  const getContextInfo = () => {
    if (isAgent) {
      return {
        label: agentMeta?.tagline ? `AgentesAI Stack · ${agentMeta.tagline}` : 'AgentesAI Stack',
        icon: Bot,
        color: 'text-teal-400',
      };
    }
    if (isOsint) {
      return {
        label: osintMeta?.tagline ? `OSINT & Recon · ${osintMeta.tagline}` : 'OSINT & Fontes Abertas',
        icon: Shield,
        color: 'text-amber-400',
      };
    }
    if (isLLM) return { label: 'LLM Guide', icon: Sparkles, color: 'text-emerald-500' };
    if (isAppHost) return { label: 'Hosts de Aplicação', icon: Layers, color: 'text-teal-400' };
    if (isAiOs) {
      if (aiOsMeta?.category === 'agentic') {
        return { label: 'Sistema Agêntico', icon: Bot, color: 'text-cyan-400' };
      }
      if (aiOsMeta?.category === 'infra') {
        return { label: 'Infraestrutura & Servidor IA', icon: Server, color: 'text-lime-400' };
      }
      return { label: 'Workstation IA · Drivers & Attention', icon: Monitor, color: 'text-emerald-400' };
    }
    if (isOsEntry) return { label: 'Sistemas OS & Distros', icon: Monitor, color: 'text-cyan-400' };
    if (isVirt) return { label: 'Virtualização & Hipervisores', icon: Server, color: 'text-emerald-400' };
    if (isDistro) return { label: 'Sistemas OS & Distros', icon: Monitor, color: 'text-cyan-400' };
    if (isWhiteLabel) return { label: 'White Labels', icon: Tag, color: 'text-blue-500' };
    if (isIntelligentTable) return { label: 'App Cloud\'s', icon: LayoutDashboard, color: 'text-purple-500' };
    if (isStack) return { label: 'Stacks/Desenvolvimento', icon: Code2, color: 'text-zinc-500' };
    return { label: 'Stacks', icon: Gauge, color: 'text-zinc-500' };
  };

  const context = getContextInfo();
  const { getVaultItem, downloadToVault, downloadingItemId } = useServerFleet();
  const { showToast } = useToast();

  const vaultSector: VaultSector = isAgent
    ? 'agents'
    : isLLM
      ? 'llm'
      : isOsint
        ? 'osint'
        : isDistro || isAiOs
          ? 'distros'
          : isStack
            ? 'stacks'
            : 'platforms';

  const cachedVaultItem = getVaultItem(platform.id);
  const isDownloadingVault = downloadingItemId === platform.id;

  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);
  const [expandedAdvantage, setExpandedAdvantage] = React.useState<number | null>(null);
  const [expandedDeployMethod, setExpandedDeployMethod] = React.useState<string | null>(null);
  const [showHardwareGuide, setShowHardwareGuide] = React.useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = React.useState(false);
  const [expandedAudience, setExpandedAudience] = React.useState<number | null>(null);
  const [expandedExample, setExpandedExample] = React.useState<number | null>(null);
  const [isHardwareExpanded, setIsHardwareExpanded] = React.useState(window.innerWidth >= 1024);
  const [isMetricsExpanded, setIsMetricsExpanded] = React.useState(window.innerWidth >= 1024);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsHardwareExpanded(true);
        setIsMetricsExpanded(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sendToTerminal = (command: string) => {
    setIsTerminalOpen(true);
    // Dispatch custom event for the terminal to pick up
    window.dispatchEvent(new CustomEvent('terminal:paste', { detail: command }));
  };

  const parseHardware = (hw: string) => {
    const parts = hw.split(' / ');
    return {
      ram: parts[0] || 'N/A',
      cpu: parts[1] || 'N/A',
      disk: parts[2] || 'N/A'
    };
  };

  const minHw = parseHardware(platform.hardwareMin);
  const recHw = parseHardware(platform.hardwareRec);

  const deployMethodsList = [
    { key: 'dragNDrop', label: 'Drag n Drop', icon: MousePointer2 },
    { key: 'autoDeploy', label: 'Deploy Automático (Git)', icon: GitBranch },
    { key: 'ftp', label: 'Deploy via FTP', icon: Server },
    { key: 'upload', label: 'Deploy via Upload', icon: FileUp },
    { key: 'cli', label: 'Deploy via CLI', icon: Terminal },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-7xl mx-auto space-y-12 pb-20"
    >
      {/* Header Navigation */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-emerald-500 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-bold">Voltar para lista</span>
      </button>

      {/* Hero Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded text-[10px] font-black uppercase tracking-widest">
            #{platform.position}
          </span>
          <span className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest ${
            platform.difficulty === 'Muito fácil' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
            platform.difficulty === 'Fácil' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' :
            platform.difficulty === 'Médio' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
            'bg-red-500/10 text-red-500 border border-red-500/20'
          }`}>
            {platform.difficulty}
          </span>
          {osTierInfo && (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border text-[10px] font-black uppercase tracking-widest ${osTierInfo.headerBadgeClass}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${osTierInfo.dotClass}`} />
              {osTierInfo.label}
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <context.icon className={`w-4 h-4 ${context.color}`} />
            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${context.color}`}>{context.label}</span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-zinc-100">{platform.name}</h1>
          <p className="text-xl text-zinc-400 font-medium max-w-2xl">{platform.focus}</p>
          {osTierInfo && (
            <p className="text-xs text-zinc-400 max-w-3xl flex items-start gap-2">
              <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${osTierInfo.dotClass}`} />
              <span>
                <strong className={osTierInfo.textClass}>Nível de Entrega — {osTierInfo.label}:</strong>{' '}
                {osTierInfo.rationale}
              </span>
            </p>
          )}
          
          {platform.implementationGuide && (
            <div className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl max-w-3xl">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Guia de Implementação</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">{platform.implementationGuide}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          {platform.repoUrl && (
            <a 
              href={platform.repoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-black uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Github className="w-4 h-4" /> Repositório
            </a>
          )}
          {platform.downloadUrl && (
            <a 
              href={platform.downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-500 text-zinc-950 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Download className="w-4 h-4" /> Download Direto
            </a>
          )}
          {platform.docsUrl && (
            <a 
              href={platform.docsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-purple-500/20 transition-all flex items-center gap-2 shadow-lg shadow-purple-500/10"
            >
              <BookOpen className="w-4 h-4" /> Documentação
            </a>
          )}
          {platform.zipUrl && (
            <a 
              href={platform.zipUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-emerald-500/20 transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Download className="w-4 h-4" /> Download ZIP
            </a>
          )}
          {platform.huggingFaceUrl && (
            <a 
              href={platform.huggingFaceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-orange-500/10 border border-orange-500/20 text-orange-500 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-orange-500/20 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <Sparkles className="w-4 h-4" /> Hugging Face Hub
            </a>
          )}
          {platform.supportedStacks && platform.supportedStacks.length > 0 && (
            <button 
              onClick={() => document.getElementById('stacks-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-zinc-800 transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-blue-500" /> Ver Tecnologias
            </button>
          )}
          {platform.deployMethods?.ftp && (
            <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl space-y-2 max-w-sm">
              <div className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                <Terminal className="w-3 h-3" /> Acesso SSH/FTP Recomendado
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Esta stack requer manipulação direta de arquivos de configuração. Use o painel de gerenciamento abaixo para conectar ao seu servidor e automatizar o deploy.
              </p>
            </div>
          )}
          {getPlatformVideos(platform).length > 0 && (
            <button
              onClick={() => document.getElementById('videos-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 bg-red-500/10 border border-red-500/25 text-red-400 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-red-500/20 transition-all flex items-center gap-2"
            >
              <Youtube className="w-4 h-4" /> Vídeos & Demos
            </button>
          )}
          <button 
            onClick={() => setIsTerminalOpen(true)}
            className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-emerald-500/20 transition-all flex items-center gap-2"
          >
            <Terminal className="w-4 h-4" /> Gerenciar Servidor (SSH/FTP)
          </button>
          {cachedVaultItem ? (
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('chimera:navigate', { detail: { tab: 'vault' } }))}
              className="px-6 py-3 bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-emerald-500/25 transition-all flex items-center gap-2"
            >
              <PackageCheck className="w-4 h-4" /> No Cofre ({(cachedVaultItem.sizeBytes / 1024).toFixed(0)} KB)
            </button>
          ) : (platform.repoUrl || platform.downloadUrl || platform.zipUrl || platform.installCommand) && (
            <button
              disabled={isDownloadingVault}
              onClick={async () => {
                try {
                  const saved = await downloadToVault({
                    itemId: platform.id,
                    itemName: platform.name,
                    sector: vaultSector,
                    downloadUrl: platform.downloadUrl,
                    zipUrl: platform.zipUrl,
                    repoUrl: platform.repoUrl,
                    installCommand: platform.installCommand,
                    technologies: platform.subcategories.join(', '),
                    hardwareMin: platform.hardwareMin,
                  });
                  showToast('Salvo no Cofre Quimera', `${saved.itemName} armazenado em ${saved.relativePath}`, 'success');
                } catch (err: any) {
                  showToast('Erro ao Baixar', err?.message || 'Não foi possível salvar no cofre.', 'error');
                }
              }}
              className="px-6 py-3 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-blue-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isDownloadingVault ? <Loader2 className="w-4 h-4 animate-spin" /> : <HardDrive className="w-4 h-4" />}
              {isDownloadingVault ? 'Baixando p/ HD...' : 'Salvar no Cofre Offline (HD)'}
            </button>
          )}
        </div>

        <PlatformHeroBanner
          platform={platform}
          onJumpToVideos={() => document.getElementById('videos-section')?.scrollIntoView({ behavior: 'smooth' })}
        />

        {wlMeta && (
          <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-blue-400">
                <Tag className="w-3.5 h-3.5 shrink-0" />
                <span>Categoria</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed font-bold">{wlMeta.subCategoryLabel}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-400">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>White Label / Branding</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{wlMeta.whiteLabelFeature}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-300">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>Licença & Código</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{wlMeta.licenseType}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-purple-400">
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>Multi-Tenancy</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{wlMeta.multiTenancy}</p>
            </div>
          </div>
        )}

        {appHostMeta && (
          <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-teal-500/5 border border-teal-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-teal-400">
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>Mecanismo & Runtime</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{appHostMeta.hostEngine}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-400">
                <HardDrive className="w-3.5 h-3.5 shrink-0" />
                <span>Storage & Pools</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{appHostMeta.storageArchitecture}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-300">
                <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                <span>Catálogo de Apps</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{appHostMeta.appCatalog}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-sky-500/5 border border-sky-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-sky-400">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>Acesso & Rede</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{appHostMeta.accessAndSecurity}</p>
            </div>
          </div>
        )}

        {aiOsMeta && (
          <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                <Cpu className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Stack de Drivers</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{aiOsMeta.driverStack}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-400">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>FlashAttention</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{aiOsMeta.flashAttention}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-300">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>SageAttention</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{aiOsMeta.sageAttention}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-cyan-400">
                <Bot className="w-3.5 h-3.5 shrink-0" />
                <span>Prontidão Agêntica</span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed">{aiOsMeta.agentReadiness}</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-12">
          
          {/* Modelo LLM Recomendado */}
          {isLLM && platform.modelName && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" /> Modelo LLM Recomendado
              </h3>
              <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-black text-zinc-100">{platform.modelName}</h4>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-[10px] font-black uppercase tracking-widest">
                    {platform.modelSize}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Formato</span>
                    <p className="text-sm font-bold text-zinc-300">{platform.modelFormat}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Quantização</span>
                    <p className="text-sm font-bold text-zinc-300">{platform.quantization}</p>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Requisito de VRAM</span>
                    <p className="text-sm font-bold text-emerald-400">{platform.vramRequirement}</p>
                  </div>
                </div>

                {platform.huggingFaceUrl && (
                  <a 
                    href={platform.huggingFaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-3 h-3" /> Ver no Hugging Face
                  </a>
                )}
              </div>
            </section>
          )}

          {/* Para Quem */}
          {platform.audiences && platform.audiences.length > 0 && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" /> Para Quem (Clique para ver detalhes)
              </h3>
              <div className="space-y-4">
                {platform.audiences.map((audience, i) => (
                  <div key={i} className="space-y-2">
                    <button 
                      onClick={() => setExpandedAudience(expandedAudience === i ? null : i)}
                      className={`w-full p-6 bg-zinc-900/40 border rounded-2xl flex items-center justify-between transition-all text-left ${
                        expandedAudience === i ? 'border-blue-500/50 bg-blue-500/5' : 'border-zinc-800/50 hover:border-blue-500/30'
                      }`}
                    >
                      <h4 className={`font-black text-sm uppercase tracking-tight ${expandedAudience === i ? 'text-blue-400' : 'text-zinc-100'}`}>
                        {audience.title}
                      </h4>
                      <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${expandedAudience === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {expandedAudience === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-6 bg-zinc-900/20 border border-zinc-800/30 rounded-2xl">
                            <p className="text-zinc-400 text-sm leading-relaxed font-medium">{audience.description}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pilhas Suportadas */}
          {platform.supportedStacks && platform.supportedStacks.length > 0 && (
            <section id="stacks-section" className="space-y-6 scroll-mt-32">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-500" /> Tecnologias Suportadas
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {platform.supportedStacks.map((stack, i) => (
                  <div key={i} className="p-5 bg-blue-500/5 border border-blue-500/10 rounded-2xl flex items-start gap-4 hover:bg-blue-500/10 transition-colors">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-zinc-100 font-black text-sm uppercase tracking-tight">{stack.name}</h4>
                      <p className="text-zinc-400 text-xs leading-relaxed font-medium">{stack.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exemplos de Aplicação */}
          <section className="space-y-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-500" /> Exemplos de Aplicação (Clique para expandir)
            </h3>
            <div className="space-y-4">
              {platform.detailedExamples.map((example, i) => {
                const isObject = typeof example !== 'string';
                const title = isObject ? (example as any).title : `Exemplo ${i + 1}`;
                const description = isObject ? (example as any).description : (example as string);
                const isExpanded = expandedExample === i;

                return (
                  <div key={i} className="space-y-2">
                    <button 
                      onClick={() => setExpandedExample(isExpanded ? null : i)}
                      className={`w-full p-6 bg-zinc-900/40 border rounded-2xl flex items-center justify-between transition-all text-left ${
                        isExpanded ? 'border-blue-500/50 bg-blue-500/5' : 'border-zinc-800/50 hover:border-blue-500/30'
                      }`}
                    >
                      <h4 className={`font-black text-sm uppercase tracking-tight ${isExpanded ? 'text-blue-400' : 'text-zinc-100'}`}>
                        {title}
                      </h4>
                      <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-6 bg-zinc-900/20 border border-zinc-800/30 rounded-2xl">
                            <p className="text-zinc-400 text-sm leading-relaxed font-medium">{description}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Vantagens */}
          <section className="space-y-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-500" /> Vantagens (Clique para entender)
            </h3>
            <div className="flex flex-wrap gap-3">
              {(Array.isArray(platform.advantages) ? platform.advantages : platform.advantages.split(' • ')).map((adv, i) => {
                const isObject = typeof adv !== 'string';
                const tag = isObject ? (adv as any).tag : (adv as string);
                const explanation = isObject ? (adv as any).explanation : null;
                const youtubeUrl = isObject ? (adv as any).youtubeUrl : null;

                return (
                  <div key={i} className="w-full">
                    <button
                      onClick={() => explanation && setExpandedAdvantage(expandedAdvantage === i ? null : i)}
                      className={`px-4 py-2 border rounded-lg text-xs font-bold transition-all flex items-center justify-between w-full text-left group ${
                        explanation ? 'cursor-pointer' : 'cursor-default'
                      } ${
                        expandedAdvantage === i 
                          ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20' 
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-blue-500/30 hover:text-blue-400'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Zap className={`w-3 h-3 ${expandedAdvantage === i ? 'text-white' : 'text-blue-500'}`} />
                        {tag}
                      </span>
                      {explanation && (
                        <motion.div
                          animate={{ rotate: expandedAdvantage === i ? 180 : 0 }}
                          className="text-zinc-500 group-hover:text-blue-400 transition-colors"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      )}
                    </button>
                    
                    <AnimatePresence>
                      {expandedAdvantage === i && explanation && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 p-5 bg-zinc-900/60 border border-zinc-800/50 rounded-xl text-sm text-zinc-400 leading-relaxed space-y-4">
                            <p className="font-medium">{explanation}</p>
                            {youtubeUrl && (
                              <a 
                                href={youtubeUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-all font-black uppercase tracking-widest text-[10px]"
                              >
                                <Youtube className="w-4 h-4" /> Ver Tutorial no YouTube
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Métodos de Deploy */}
          {platform.deployMethods && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-blue-500" /> Métodos de Deploy
                </h3>
              </div>
              
              {platform.deployDescription && (
                <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl text-xs text-zinc-400 leading-relaxed italic">
                  {platform.deployDescription}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3">
                {deployMethodsList.map((method) => {
                  const isSupported = (platform.deployMethods as any)[method.key];
                  const detail = platform.deployDetails?.[method.key as keyof typeof platform.deployMethods];
                  const isExpanded = expandedDeployMethod === method.key;

                  return (
                    <div key={method.key} className="space-y-2">
                      <button 
                        onClick={() => isSupported && detail && setExpandedDeployMethod(isExpanded ? null : method.key)}
                        className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all text-left ${
                          isSupported 
                            ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10' 
                            : 'bg-zinc-900/20 border-zinc-800/30 text-zinc-600 grayscale opacity-50 cursor-not-allowed'
                        } ${isExpanded ? 'ring-2 ring-emerald-500/50' : ''}`}
                      >
                        <div className="flex items-center gap-3">
                          <method.icon className={`w-4 h-4 ${isSupported ? 'text-emerald-400' : 'text-zinc-600'}`} />
                          <span className="text-xs font-black uppercase tracking-widest">{method.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {isSupported ? (
                            <>
                              <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest bg-emerald-500/20 px-2 py-1 rounded">
                                <Check className="w-3 h-3" /> Suportado
                              </div>
                              {detail && (
                                <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                              )}
                            </>
                          ) : (
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Não disponível</span>
                          )}
                        </div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && detail && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-5 bg-zinc-900/60 border border-zinc-800/50 rounded-xl space-y-4">
                              <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                                {detail.description}
                              </p>
                              {detail.script && (
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-zinc-500">
                                    <span>Script / Código</span>
                                  </div>
                                  <div className="flex items-center justify-between bg-black/50 p-3 rounded-lg border border-zinc-800 group/deploy">
                                    <code className="text-emerald-400 font-mono text-[11px] break-all">{detail.script}</code>
                                    <div className="flex items-center gap-2 ml-4 shrink-0">
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          sendToTerminal(detail.script!);
                                        }}
                                        className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"
                                        title="Enviar para Terminal"
                                      >
                                        <Power className="w-3 h-3" />
                                      </button>
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleCopy(detail.script!, 888);
                                        }}
                                        className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"
                                      >
                                        {copiedIndex === 888 ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                                        {copiedIndex === 888 ? 'Copiado' : 'Copiar'}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        </div>

        {/* Right Column */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* Guia de Instalação */}
          {platform.installationSteps && platform.installationSteps.length > 0 && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" /> Guia de Instalação Passo a Passo
              </h3>
              <div className="space-y-4">
                {platform.installationSteps.map((step, i) => (
                  <div key={i} className="relative pl-8 pb-8 last:pb-0">
                    {/* Linha conectora */}
                    {i !== platform.installationSteps!.length - 1 && (
                      <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-zinc-800" />
                    )}
                    
                    {/* Círculo do passo */}
                    <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-zinc-900 border-2 border-blue-500 flex items-center justify-center z-10">
                      <span className="text-[10px] font-black text-blue-500">{i + 1}</span>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <h4 className="text-zinc-100 font-black text-sm uppercase tracking-tight">{step.title}</h4>
                        <p className="text-zinc-400 text-xs font-medium leading-relaxed">{step.description}</p>
                      </div>

                      {step.command && (
                        <div className="flex items-center justify-between bg-black/50 p-3 rounded-xl border border-zinc-800 group/step">
                          <code className="text-blue-400 font-mono text-[11px] break-all">{step.command}</code>
                          <div className="flex items-center gap-2 ml-4 shrink-0">
                            <button 
                              onClick={() => sendToTerminal(step.command!)}
                              className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"
                              title="Enviar para Terminal"
                            >
                              <Power className="w-3 h-3" />
                            </button>
                            <button 
                              onClick={() => handleCopy(step.command!, i + 200)}
                              className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-widest"
                            >
                              {copiedIndex === i + 200 ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                              {copiedIndex === i + 200 ? 'Copiado' : 'Copiar'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Métricas de Aplicabilidade */}
          {platform.applicabilityMetrics && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-emerald-500" /> Métricas de Aplicabilidade
                </h3>
                <button 
                  onClick={() => setIsMetricsExpanded(!isMetricsExpanded)}
                  className="lg:hidden p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-emerald-500 transition-all"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMetricsExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              <AnimatePresence initial={false}>
                {isMetricsExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl space-y-8">
                      {[
                        { label: 'Enterprise Ready', score: platform.applicabilityMetrics.enterpriseReady, color: 'bg-blue-500', icon: Shield },
                        { label: 'Research Focus', score: platform.applicabilityMetrics.researchFocus, color: 'bg-purple-500', icon: BookOpen },
                        { label: 'Personal Use', score: platform.applicabilityMetrics.personalUse, color: 'bg-emerald-500', icon: Users },
                        { label: 'Edge Computing', score: platform.applicabilityMetrics.edgeComputing, color: 'bg-yellow-500', icon: Zap },
                      ].map((metric, idx) => (
                        <div key={idx} className="space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <metric.icon className="w-3 h-3 text-zinc-500" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{metric.label}</span>
                            </div>
                            <span className="text-xs font-black text-zinc-100">{metric.score}%</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${metric.score}%` }}
                              transition={{ duration: 1, delay: idx * 0.1 }}
                              className={`h-full rounded-full ${metric.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          )}

          {/* Métricas de Performance */}
          {platform.metrics && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-500" /> Métricas & Performance {isLLM && <span className="text-[9px] text-zinc-600">(Base: {platform.modelName || 'Llama 3 8B'})</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-500 uppercase">Tokens/Sec (t/s)</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">{platform.metrics.tokensPerSec || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-500 uppercase">Uso de VRAM</span>
                    <span className="text-xs font-mono font-bold text-blue-400">{platform.metrics.vramUsage || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-500 uppercase">Latência</span>
                    <span className="text-xs font-mono font-bold text-yellow-400">{platform.metrics.latency || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-zinc-500 uppercase">Eficiência</span>
                    <span className="text-xs font-mono font-bold text-zinc-100">{platform.metrics.efficiency || 'N/A'}</span>
                  </div>
                </div>

                {platform.metrics.scores && (
                  <div className="p-5 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-4">
                    {Object.entries(platform.metrics.scores).map(([label, score]) => (
                      <div key={label} className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-500">
                          <span>{label}</span>
                          <span>{score}/10</span>
                        </div>
                        <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${score * 10}%` }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Requisitos de Hardware */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Layout className="w-4 h-4 text-blue-500" /> Requisitos de Hardware
              </h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowHardwareGuide(true)}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-emerald-500 transition-all"
                >
                  <Monitor className="w-3 h-3" /> Guia Comparativo
                </button>
                <button 
                  onClick={() => setIsHardwareExpanded(!isHardwareExpanded)}
                  className="lg:hidden p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-emerald-500 transition-all"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${isHardwareExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isHardwareExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mínimo */}
                    <div className="p-6 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Mínimo</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <Database className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">RAM</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{minHw.ram}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <Cpu className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">CPU</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{minHw.cpu}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <HardDrive className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">Disco</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{minHw.disk}</span>
                        </div>
                      </div>
                    </div>

                    {/* Recomendado */}
                    <div className="p-6 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Recomendado</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <Database className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">RAM</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{recHw.ram}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <Cpu className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">CPU</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{recHw.cpu}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-zinc-400">
                            <HardDrive className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase">Disco</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-zinc-100">{recHw.disk}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Embedded Simulator */}
                  <div className="mt-8 space-y-6">
                    <div className="flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-emerald-500" />
                      <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">
                        {isLLM ? 'Simulador de Inferência (Hardware Compatível)' : 'Simulador de Hardware em Tempo Real'}
                      </h3>
                    </div>
                    <HardwareSimulator 
                      initialPlatformId={platform.id} 
                      hidePlatformSelector={true} 
                      isLLM={isLLM}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Sistemas Suportados */}
          {platform.supportedDistros && platform.supportedDistros.length > 0 && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-500" /> Sistemas Suportados & Comandos
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {platform.supportedDistros.map((distro, i) => (
                  <div key={i} className="p-6 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                        <Server className="w-4 h-4 text-blue-400" />
                      </div>
                      <h4 className="text-zinc-100 font-black text-sm uppercase tracking-tight">{distro.name}</h4>
                    </div>
                    <div className="flex items-center justify-between bg-black/50 p-4 rounded-xl border border-zinc-800 group/distro">
                      <code className="text-emerald-400 font-mono text-xs break-all">{distro.command}</code>
                      <div className="flex items-center gap-2 ml-4 shrink-0">
                        <button 
                          onClick={() => sendToTerminal(distro.command)}
                          className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                          title="Enviar para Terminal"
                        >
                          <Power className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => handleCopy(distro.command, i + 500)}
                          className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                        >
                          {copiedIndex === i + 500 ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          {copiedIndex === i + 500 ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Banco de Comandos */}
          {platform.commands && platform.commands.length > 0 && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-blue-500" /> Banco de Comandos
              </h3>
              <div className="space-y-4">
                {platform.commands.map((cmd, i) => (
                  <div key={i} className="p-6 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-zinc-100 font-black text-sm uppercase tracking-tight">{cmd.title}</h4>
                      <p className="text-zinc-500 text-xs font-medium">{cmd.description}</p>
                    </div>
                    <div className="flex items-center justify-between bg-black/50 p-4 rounded-xl border border-zinc-800 group/cmd">
                      <code className="text-blue-400 font-mono text-xs break-all">{cmd.command}</code>
                      <div className="flex items-center gap-2 ml-4 shrink-0">
                        <button 
                          onClick={() => sendToTerminal(cmd.command)}
                          className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                          title="Enviar para Terminal"
                        >
                          <Power className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => handleCopy(cmd.command, i)}
                          className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                        >
                          {copiedIndex === i ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          {copiedIndex === i ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Instalação Rápida */}
          {platform.installCommand && (
            <section className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-500" /> Instalação Rápida
              </h3>
              <div className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl space-y-6">
                <div className="flex items-center justify-between bg-black/50 p-5 rounded-xl border border-zinc-800 group/cmd">
                  <code className="text-blue-400 font-mono text-sm break-all">{platform.installCommand}</code>
                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    <button 
                      onClick={() => sendToTerminal(platform.installCommand || '')}
                      className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                      title="Enviar para Terminal"
                    >
                      <Power className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => handleCopy(platform.installCommand || '', 999)}
                      className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                    >
                      {copiedIndex === 999 ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      {copiedIndex === 999 ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
                <p className="text-zinc-500 text-sm font-medium">
                  Interface disponível em <a href="http://localhost:8000" className="text-blue-400 hover:underline">http://localhost:8000</a> após instalação.
                </p>
              </div>
            </section>
          )}

        </div>

      </div>

      {/* Context Specific Sections */}
      <section className="space-y-12 mt-12">
        {isLLM && (
          <>
            <div className="p-8 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl space-y-8">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-emerald-500" />
                <h2 className="text-2xl font-black text-zinc-100 uppercase tracking-tighter">LLM Guide</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-300 uppercase tracking-widest">Configuração Recomendada</h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Use quantização Q4_K_M para melhor equilíbrio entre performance e qualidade.</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Aloque pelo menos 80% da VRAM para o modelo se estiver usando GPU.</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> Mantenha o contexto em 4096 tokens para evitar degradação de performance.</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-300 uppercase tracking-widest">Dicas de Uso</h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-500" /> Utilize prompts estruturados (System, User, Assistant).</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-500" /> Experimente diferentes temperaturas (0.7 para criatividade, 0.2 para lógica).</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-500" /> Verifique a compatibilidade do driver CUDA/Metal.</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <PromptEngineeringPanel platformId={platform.id} platformName={platform.name} />
          </>
        )}

        {isWhiteLabel && (
          <div className="p-8 bg-blue-500/5 border border-blue-500/15 rounded-3xl space-y-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Tag className="w-6 h-6 text-blue-400" />
                <div>
                  <h2 className="text-2xl font-black text-zinc-100 uppercase tracking-tighter">
                    Recursos White Label & Re-branding
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Personalização de marca, hospedagem soberana e modelo de entrega para clientes e agências
                  </p>
                </div>
              </div>
              {wlMeta && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl border bg-blue-500/10 text-blue-400 border-blue-500/25">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  {wlMeta.subCategoryLabel}
                </span>
              )}
            </div>

            {/* Architecture & Capabilities Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Customização de Marca</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {wlMeta?.whiteLabelFeature || 'Remoção de logos externos, substituição de cores e telas de login sob medida.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Licenciamento & Governança</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {wlMeta?.licenseType ? `Licença: ${wlMeta.licenseType}. Código aberto para hospedar em infraestrutura própria sem taxas por usuário.` : 'Código aberto e auto-hospedável com controle total.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Pilha & Integração</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {wlMeta?.integrationStack || 'Integração via APIs REST, Webhooks e deploy simplificado via Docker.'}
                </p>
              </div>
            </div>

            {/* Table of Rebranding Features */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-800/60 bg-zinc-900/40">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/80">
                    <th className="py-3.5 px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Recurso de Marca</th>
                    <th className="py-3.5 px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Disponibilidade</th>
                    <th className="py-3.5 px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Método de Aplicação</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-zinc-300 divide-y divide-zinc-800/50">
                  <tr>
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      Logo & Favicon Customizados
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold text-xs">Suportado</td>
                    <td className="py-3.5 px-4 text-zinc-400 text-xs">Upload via Painel Administrativo ou montagem de volume no container</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      Domínio Próprio & Subdomínio CNAME
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold text-xs">Suportado</td>
                    <td className="py-3.5 px-4 text-zinc-400 text-xs">Apontamento de DNS CNAME via NGINX/Traefik com SSL Let's Encrypt automático</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      Paleta de Cores & Injeção de CSS
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold text-xs">Suportado</td>
                    <td className="py-3.5 px-4 text-zinc-400 text-xs">Configuração hexadecimal de temas e injeção de classes CSS customizadas</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      Remoção de Créditos & Menções
                    </td>
                    <td className="py-3.5 px-4 text-emerald-400 font-bold text-xs">Suportado</td>
                    <td className="py-3.5 px-4 text-zinc-400 text-xs">Totalmente oculta nas telas do cliente, rodapés e e-mails transacionais</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Agency Deployment Strategy Guide */}
            <div className="p-5 bg-zinc-900/40 border border-zinc-800/40 rounded-2xl space-y-3">
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Guia de Entrega Comercial para Agências & Consultorias
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-300">
                <div className="p-3.5 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-blue-300">1. Modelo SaaS Próprio</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Hospede a plataforma em sua VPS e cobre mensalidades recorrentes dos clientes por assentos, canais ou planos de uso.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-emerald-300">2. Implantação Dedicada</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Instale a stack na nuvem do próprio cliente cobrando taxa de setup de engenharia e contrato de suporte e manutenção mensal.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-purple-300">3. Domínio e Certificados</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Use Nginx Proxy Manager ou Traefik com wildcard SSL para emitir certificados HTTPS automáticos para cada cliente novo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {isIntelligentTable && (
          <div className="p-8 bg-purple-500/5 border border-purple-500/10 rounded-3xl space-y-8">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-6 h-6 text-purple-500" />
              <h2 className="text-2xl font-black text-zinc-100 uppercase tracking-tighter">App Cloud's</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Automação', value: 'Alta', icon: Zap, color: 'text-yellow-500' },
                { label: 'Integração API', value: 'Nativa', icon: Terminal, color: 'text-blue-500' },
                { label: 'Escalabilidade', score: 95, icon: Gauge, color: 'text-emerald-500' },
                { label: 'Segurança', value: 'Enterprise', icon: Shield, color: 'text-purple-500' },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-zinc-900/60 border border-zinc-800/50 rounded-2xl space-y-3">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{item.label}</span>
                    <p className="text-lg font-black text-zinc-100">{item.value || `${item.score}%`}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isAppHost && (
          <div className="p-8 bg-teal-500/5 border border-teal-500/15 rounded-3xl space-y-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Layers className="w-6 h-6 text-teal-400" />
                <div>
                  <h2 className="text-2xl font-black text-zinc-100 uppercase tracking-tighter">
                    Painel do Host de Aplicação & Containers
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Visão operacional de orquestração, pools de dados, catálogo de auto-hospedagem e políticas de segurança
                  </p>
                </div>
              </div>
              {osTierInfo && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl border ${osTierInfo.headerBadgeClass}`}>
                  <span className={`w-2 h-2 rounded-full ${osTierInfo.dotClass}`} />
                  {osTierInfo.label}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-wider">
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span>Motor de Containers</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {appHostMeta?.hostEngine || 'Gerenciamento via Docker Engine, Podman ou runtime nativo de aplicações.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  <HardDrive className="w-4 h-4 shrink-0" />
                  <span>Arquitetura de Storage</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {appHostMeta?.storageArchitecture || 'Armazenamento de volumes persistentes, pools e snapshots.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span>Loja & Catálogo de Apps</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {appHostMeta?.appCatalog || 'Repositório de templates e aplicações prontas para deploy em 1 clique.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Rede & Segurança</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {appHostMeta?.accessAndSecurity || 'Proxy reverso, certificados SSL automáticos e controle de acesso.'}
                </p>
              </div>

              <div className="p-5 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl space-y-2.5 md:col-span-2 lg:col-span-2">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  <Database className="w-4 h-4 shrink-0" />
                  <span>Backup & Disaster Recovery</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {appHostMeta?.backupAndRestore || 'Snapshots agendados, replicação off-site e restauração com validação de integridade.'}
                </p>
              </div>
            </div>

            {/* Homelab Best Practices Guide */}
            <div className="p-5 bg-zinc-900/40 border border-zinc-800/40 rounded-2xl space-y-3">
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-teal-400" />
                Boas Práticas Operacionais para este Host
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-300">
                <div className="p-3 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-teal-300">1. Persistência de Dados</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Mantenha configurações e bancos de dados em volumes mapeados em SSD/NVMe dedicados, separando os pools de massa de arquivos.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-sky-300">2. Exposição Segura</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Evite abrir portas diretamente no roteador. Dê preferência a redes overlay (Tailscale, WireGuard) ou Cloudflare Tunnels com 2FA.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-black/30 border border-zinc-800/50 space-y-1">
                  <span className="font-bold text-amber-300">3. Rotina 3-2-1</span>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Configure snapshots periódicos (Btrfs/ZFS) e replicação remota criptografada para storage S3/Borg dos seus dados críticos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Vídeos, Demos & Tutoriais */}
      <PlatformVideoGallery platform={platform} />

      {/* Download Center */}
      {(platform.downloadUrl || platform.docsUrl || platform.zipUrl || platform.repoUrl) && (
        <section className="space-y-6 mt-12">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
            <Download className="w-4 h-4 text-emerald-500" /> Centro de Downloads & Documentação
          </h3>
          <div className={`grid grid-cols-1 ${platform.docsUrl ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6`}>
            {platform.downloadUrl && (
              <a 
                href={platform.downloadUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl hover:border-emerald-500/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <Download className="w-6 h-6 text-emerald-500" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-zinc-700 group-hover:text-emerald-500 transition-colors" />
                </div>
                <h4 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-2">
                  {platform.docsUrl || isVirt || isDistro || isAppHost || isAiOs ? 'Download Direto / Releases' : 'Documentação Oficial'}
                </h4>
                <p className="text-sm text-zinc-400 font-medium">
                  {platform.docsUrl || isVirt || isDistro || isAppHost || isAiOs
                    ? `Acesse a página oficial de download, instaladores, releases ou pacotes de ${platform.name}.`
                    : `Acesse o guia completo, APIs e manuais de configuração para ${platform.name}.`}
                </p>
              </a>
            )}
            {platform.docsUrl && (
              <a 
                href={platform.docsUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-purple-400" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-zinc-700 group-hover:text-purple-400 transition-colors" />
                </div>
                <h4 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-2">Documentação Oficial</h4>
                <p className="text-sm text-zinc-400 font-medium">Consulte guias de arquitetura, referências de API, exemplos e configuração de {platform.name}.</p>
              </a>
            )}
            {platform.zipUrl ? (
              <a 
                href={platform.zipUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl hover:border-emerald-500/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <FileUp className="w-6 h-6 text-emerald-500" />
                  </div>
                  <Download className="w-5 h-5 text-zinc-700 group-hover:text-emerald-500 transition-colors" />
                </div>
                <h4 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-2">Código Fonte (ZIP)</h4>
                <p className="text-sm text-zinc-400 font-medium">Baixe a versão mais recente do código fonte para instalação manual ou customização.</p>
              </a>
            ) : platform.repoUrl ? (
              <a 
                href={platform.repoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-8 bg-zinc-900/40 border border-zinc-800/50 rounded-3xl hover:border-blue-500/50 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors">
                    <Github className="w-6 h-6 text-blue-500" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-zinc-700 group-hover:text-blue-500 transition-colors" />
                </div>
                <h4 className="text-xl font-black text-zinc-100 uppercase tracking-tighter mb-2">Repositório GitHub</h4>
                <p className="text-sm text-zinc-400 font-medium">Explore o código-fonte, releases, issues e README técnico de {platform.name}.</p>
              </a>
            ) : null}
          </div>
        </section>
      )}

      <AnimatePresence>
        {showHardwareGuide && (
          <HardwareGuide 
            onClose={() => setShowHardwareGuide(false)} 
            selectedPlatform={platform}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isTerminalOpen && (
          <TerminalPanel 
            isOpen={isTerminalOpen}
            onClose={() => setIsTerminalOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
