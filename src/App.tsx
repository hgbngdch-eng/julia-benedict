import React, { useState, useEffect } from 'react';
import { PlatformTable } from './components/PlatformTable';
import { LLMPlatformCards } from './components/LLMPlatformCards';
import { SummarySection } from './components/SummarySection';
import { HardwareSimulator } from './components/HardwareSimulator';
import { PlatformDetail } from './components/PlatformDetail';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DevStackTable } from './components/DevStackTable';
import { NoCodeSection } from './components/NoCodeSection';
import { TerminalPanel } from './components/TerminalPanel';
import { ArchitectureAdvisor } from './components/ArchitectureAdvisor';
import { BestPractices } from './components/BestPractices';
import { LLMGlossary } from './components/LLMGlossary';
import { UncensoredModelsSection } from './components/UncensoredModelsSection';
import { VaultManagerView } from './components/VaultManagerView';
import { ChimeraEmblem } from './components/ChimeraEmblem';
import { Server, LayoutDashboard, BookOpen, Github, Info, Sparkles, Tag, Gauge, Layers, Code2, Zap, Terminal as TerminalIcon, Star, Cpu, Monitor, Settings, ChevronDown, GitCompare, CheckCircle2, ShieldOff, Radar, Shield, HardDrive } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from './data';
import { VIRTUALIZATION_PLATFORMS } from './virtualizationData';
import { DISTRO_PLATFORMS } from './distroData';
import { AI_OS_PLATFORMS } from './aiOsData';
import { APP_HOSTS_PLATFORMS } from './appHostsData';
import { AGENT_PLATFORMS } from './agentsData';
import { OSINT_PLATFORMS } from './osintData';
import { DistroCatalogView } from './components/DistroCatalogView';
import { AiOsCatalogView } from './components/AiOsCatalogView';
import { AppHostsCatalogView } from './components/AppHostsCatalogView';
import { WhiteLabelCatalogView } from './components/WhiteLabelCatalogView';
import { AgentsCatalogView } from './components/AgentsCatalogView';
import { OsintCatalogView } from './components/OsintCatalogView';
import { Platform } from './types';
import { GlobalSearch } from './components/GlobalSearch';
import { FavoritesSection } from './components/FavoritesSection';
import { ComparisonBar } from './components/ComparisonBar';
import { ComparisonPanel } from './components/ComparisonPanel';
import { useComparison } from './components/ComparisonContext';

export default function App() {
  const [activeTab, setActiveTab] = useState<'table' | 'whitelabel' | 'llm' | 'llmglossary' | 'uncensored' | 'stack' | 'devstacks' | 'nocode' | 'virtualization' | 'distros' | 'aios' | 'apphosts' | 'hardware' | 'vault' | 'summary' | 'favorites' | 'agents' | 'osint' | 'comparison' | 'archadvisor' | 'bestpractices'>('table');
  const [selectedWhiteLabel, setSelectedWhiteLabel] = useState<Platform | null>(null);
  const [selectedLLM, setSelectedLLM] = useState<Platform | null>(null);
  const [selectedStack, setSelectedStack] = useState<Platform | null>(null);
  const [selectedVirt, setSelectedVirt] = useState<Platform | null>(null);
  const [selectedDistro, setSelectedDistro] = useState<Platform | null>(null);
  const [selectedAiOs, setSelectedAiOs] = useState<Platform | null>(null);
  const [selectedAppHost, setSelectedAppHost] = useState<Platform | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<Platform | null>(null);
  const [selectedOsint, setSelectedOsint] = useState<Platform | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [dropdownOffset, setDropdownOffset] = useState<number>(0);

  const navRef = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const handleNavigateEvent = (e: Event) => {
      const custom = e as CustomEvent<{ tab?: typeof activeTab }>;
      if (custom.detail?.tab) {
        setActiveTab(custom.detail.tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    const handleTerminalOpen = () => {
      setIsTerminalOpen(true);
    };
    window.addEventListener('chimera:navigate', handleNavigateEvent);
    window.addEventListener('terminal:open', handleTerminalOpen);
    return () => {
      window.removeEventListener('chimera:navigate', handleNavigateEvent);
      window.removeEventListener('terminal:open', handleTerminalOpen);
    };
  }, []);

  const handleMouseEnter = (groupId: string, event: React.MouseEvent<HTMLDivElement>) => {
    setHoveredGroup(groupId);
    if (navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const groupRect = event.currentTarget.getBoundingClientRect();
      // Calculate dynamic offset from group container's top to the bottom of the navigation bar, plus an elegant 8px gap.
      const offset = (navRect.bottom - groupRect.top) + 8;
      setDropdownOffset(offset);
    }
  };

  const { isCompareOpen, setIsCompareOpen } = useComparison();

  const navGroups = [
    {
      id: 'infraestrutura',
      label: 'Infraestrutura',
      icon: <Server className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'table', label: 'Tabela Principal', icon: <LayoutDashboard className="w-3.5 h-3.5" />, description: `As ${PLATFORMS.length} principais plataformas self-hosted` },
        { id: 'virtualization', label: 'Virtualização', icon: <Server className="w-3.5 h-3.5" />, description: `${VIRTUALIZATION_PLATFORMS.length} opções: Hipervisores, HCI, K8s/KubeVirt, MicroVMs, Unikernels, Wasm e BSD/Unix` },
        { id: 'distros', label: 'Sistemas OS', icon: <Monitor className="w-3.5 h-3.5" />, description: `${DISTRO_PLATFORMS.length} sistemas puros: Servidores, Enterprise, Imutáveis, Minimalistas, Rede, SBC e BSD` },
        { id: 'aios', label: 'Workstations IA & Agênticos', icon: <Sparkles className="w-3.5 h-3.5" />, description: `${AI_OS_PLATFORMS.length} sistemas: Workstations (drivers, Flash/SageAttention), Servidores IA e Agênticos` },
        { id: 'apphosts', label: 'Hosts de Aplicação', icon: <Layers className="w-3.5 h-3.5" />, description: `${APP_HOSTS_PLATFORMS.length} sistemas integrados: ZimaOS, umbrelOS, YunoHost, CasaOS, NAS, StartOS e Cloudron` },
        { id: 'whitelabel', label: 'White Labels', icon: <Tag className="w-3.5 h-3.5" />, description: `${WHITE_LABEL_PLATFORMS.length} soluções re-brandable: CMS, CRM, Bots, APIs, Frameworks, Workflows, Chat e DBs` },
      ]
    },
    {
      id: 'ia-agentes',
      label: 'IA & Agentes',
      icon: <Sparkles className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'llm', label: 'Motores LLM', icon: <Sparkles className="w-3.5 h-3.5" />, description: 'Ollama, ExLlamaV3, KTransformers, Aphrodite, Lemonade, RamaLama, Jan' },
        { id: 'uncensored', label: 'Modelos sem censura ou recusa', icon: <ShieldOff className="w-3.5 h-3.5" />, description: 'Ornith, GLM, LFM, Kimi, Phi-4, Granite, imagem/vídeo/TTS e motores 2026' },
        { id: 'llmglossary', label: 'Glossário & Fabricantes', icon: <BookOpen className="w-3.5 h-3.5" />, description: 'Termos técnicos, fabricantes e links de download' },
        { id: 'agents', label: 'AgentesAI Stack', icon: <Cpu className="w-3.5 h-3.5" />, description: `${AGENT_PLATFORMS.length} interfaces & frameworks: LibreChat, Open WebUI, AnythingLLM, LangGraph, CrewAI, MCP, Roo Code...` },
        { id: 'nocode', label: 'No-Code AI', icon: <Zap className="w-3.5 h-3.5" />, description: 'Desenvolvimento visual de apps e fluxos' },
      ]
    },
    {
      id: 'desenvolvimento',
      label: 'Desenvolvimento',
      icon: <Code2 className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'devstacks', label: 'Pilhas Tecnológicas', icon: <Code2 className="w-3.5 h-3.5" />, description: 'Catálogo de pilhas e ferramentas homelab' },
        { id: 'archadvisor', label: 'Advisor Arquitetura', icon: <Sparkles className="w-3.5 h-3.5" />, description: 'Seletor inteligente de stack de desenvolvimento' },
        { id: 'bestpractices', label: 'Padrões & Práticas', icon: <CheckCircle2 className="w-3.5 h-3.5" />, description: 'Segurança, armazenamento e backups automatizados' },
      ]
    },
    {
      id: 'osint',
      label: 'OSINT',
      icon: <Radar className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'osint', label: 'Catálogo OSINT & Recon', icon: <Shield className="w-3.5 h-3.5" />, description: `${OSINT_PLATFORMS.length} ferramentas: Recon, SOCMINT, DNS/ASN, CTI, Metadados & IA OSINT` },
      ]
    },
    {
      id: 'utilitarios',
      label: 'Utilitários',
      icon: <Settings className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'hardware', label: 'Hardware Hub', icon: <Gauge className="w-3.5 h-3.5" />, description: 'Simulador e calculadora de recursos' },
        { id: 'vault', label: 'Cofre Offline (HD)', icon: <HardDrive className="w-3.5 h-3.5" />, description: 'Espelhamento local setorizado no HD e envio SFTP para servidores' },
        { id: 'summary', label: 'Resumos', icon: <BookOpen className="w-3.5 h-3.5" />, description: 'Insights e inteligência consolidada' },
        { id: 'favorites', label: 'Favoritos', icon: <Star className="w-3.5 h-3.5" />, description: 'Suas ferramentas marcadas com estrela' },
      ]
    }
  ];

  const handleGlobalSearchNavigate = (tab: typeof activeTab, selectedItem?: Platform | null) => {
    setActiveTab(tab === 'stack' ? 'table' : tab);
    if (tab === 'whitelabel') setSelectedWhiteLabel(selectedItem || null);
    if (tab === 'llm') setSelectedLLM(selectedItem || null);
    if (tab === 'stack') setSelectedStack(selectedItem || null);
    if (tab === 'virtualization') setSelectedVirt(selectedItem || null);
    if (tab === 'distros') setSelectedDistro(selectedItem || null);
    if (tab === 'aios') setSelectedAiOs(selectedItem || null);
    if (tab === 'apphosts') setSelectedAppHost(selectedItem || null);
    if (tab === 'agents') setSelectedAgent(selectedItem || null);
    if (tab === 'osint') setSelectedOsint(selectedItem || null);
    if (tab === 'llmglossary') setActiveTab('llmglossary');
    if (tab === 'uncensored') setActiveTab('uncensored');
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-zinc-800 overflow-x-auto md:overflow-visible no-scrollbar">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8 min-w-max">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/40 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <ChimeraEmblem variant="crest" className="w-7 h-7" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold tracking-tight text-lg text-emerald-500">Chimera <span className="text-zinc-100">Host Hub</span></span>
              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Orquestração Soberana</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-zinc-900/40 p-1.5 rounded-2xl border border-zinc-800/60 relative">
            {navGroups.map((group) => {
              const isGroupActive = group.tabs.some(t => t.id === activeTab);
              const isHovered = hoveredGroup === group.id;

              return (
                <div 
                  key={group.id}
                  className="relative group py-1"
                  onMouseEnter={(e) => handleMouseEnter(group.id, e)}
                  onMouseLeave={() => setHoveredGroup(null)}
                >
                  <button 
                    onClick={() => {
                      if (group.tabs.length === 1) {
                        setActiveTab(group.tabs[0].id as any);
                        setHoveredGroup(null);
                      }
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 border ${
                      isGroupActive 
                        ? 'bg-emerald-500 text-zinc-950 border-emerald-500/10 shadow-lg shadow-emerald-500/10' 
                        : isHovered
                          ? 'bg-zinc-800 text-zinc-100 border-zinc-700/50'
                          : 'border-transparent text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span className={isGroupActive ? 'text-zinc-950' : 'text-emerald-500'}>{group.icon}</span>
                    <span>{group.label}</span>
                    {group.tabs.length > 1 && (
                      <ChevronDown className={`w-3.5 h-3.5 opacity-60 transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`} />
                    )}
                  </button>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        style={{ top: dropdownOffset, originY: 0 }}
                        className="absolute left-0 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-2 min-w-[280px] flex flex-col gap-1 backdrop-blur-xl z-50 origin-top"
                      >
                        {group.tabs.map((tab) => {
                          const isActive = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => {
                                setActiveTab(tab.id as any);
                                setHoveredGroup(null);
                              }}
                              className={`w-full px-4 py-2.5 rounded-xl text-left text-xs transition-all flex items-center gap-3 ${
                                isActive 
                                  ? 'bg-emerald-500 text-zinc-950 font-black' 
                                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
                              }`}
                            >
                              <span className={`${isActive ? 'text-zinc-950' : 'text-emerald-500'}`}>{tab.icon}</span>
                              <div className="flex-1">
                                <div className="font-bold">{tab.label}</div>
                                <div className={`text-[9px] mt-0.5 font-medium leading-tight ${isActive ? 'text-zinc-800/80' : 'text-zinc-500'}`}>
                                  {tab.description}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsTerminalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-bold text-emerald-500 hover:bg-emerald-500/10 transition-all"
            >
              <TerminalIcon className="w-4 h-4" /> Terminal SSH/FTP
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-100 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ChimeraEmblem className="w-4 h-4 text-emerald-400" /> Núcleo Quimera 2026 • Agentes, SSH, Hardware Hub & Cofre Offline
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-[0.95] max-w-3xl">
              Orquestre infraestrutura, agentes, IA e cofre offline <span className="text-zinc-500 italic font-serif font-light">soberanos.</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
              Central autônoma para catalogar, espelhar no seu próprio HD e implantar remotamente via SSH mais de {PLATFORMS.length} plataformas self-hosted, motores LLM, agentes autônomos, OSINT e pilhas completas com detecção real de hardware.
            </p>
            <div className="pt-2 max-w-2xl">
              <GlobalSearch onNavigate={handleGlobalSearchNavigate} />
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs bg-gradient-to-br from-emerald-500/10 via-zinc-950 to-cyan-500/10 border border-zinc-800/90 rounded-3xl p-6 flex flex-col items-center text-center space-y-4 shadow-2xl shadow-emerald-500/5">
              <ChimeraEmblem variant="crest" className="w-32 h-32 drop-shadow-[0_0_24px_rgba(16,185,129,0.28)]" />
              <div className="space-y-1">
                <div className="text-xs font-black uppercase tracking-widest text-emerald-400">Quimera</div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Autonomia local em disco, cérebro arquitetural híbrido e comando direto de servidores.
                </p>
              </div>
              <div className="w-full grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setActiveTab('archadvisor')}
                  className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-[11px] font-black transition-all"
                >
                  Advisor Chat
                </button>
                <button
                  onClick={() => setActiveTab('vault')}
                  className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 rounded-xl text-[11px] font-bold transition-all"
                >
                  Cofre HD
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="px-6 max-w-7xl mx-auto pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'comparison' && (
            <motion.div
              key="comparison"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ComparisonPanel 
                onBackToView={() => setActiveTab('table')} 
                onSelectPlatformDetail={(platform) => {
                  if ((platform as any).type === 'closed' || LLM_PLATFORMS.some(lp => lp.id === platform.id)) {
                    setSelectedLLM(platform);
                    setActiveTab('llm');
                  } else if (STACK_PLATFORMS.some(sp => sp.id === platform.id)) {
                    setSelectedStack(platform);
                    setActiveTab('table');
                  } else if (VIRTUALIZATION_PLATFORMS.some(vp => vp.id === platform.id)) {
                    setSelectedVirt(platform);
                    setActiveTab('virtualization');
                  } else if (DISTRO_PLATFORMS.some(dp => dp.id === platform.id)) {
                    setSelectedDistro(platform);
                    setActiveTab('distros');
                  } else if (AI_OS_PLATFORMS.some(ap => ap.id === platform.id)) {
                    setSelectedAiOs(platform);
                    setActiveTab('aios');
                  } else if (APP_HOSTS_PLATFORMS.some(hp => hp.id === platform.id)) {
                    setSelectedAppHost(platform);
                    setActiveTab('apphosts');
                  } else if (AGENT_PLATFORMS.some(ap => ap.id === platform.id)) {
                    setSelectedAgent(platform);
                    setActiveTab('agents');
                  } else if (OSINT_PLATFORMS.some(op => op.id === platform.id)) {
                    setSelectedOsint(platform);
                    setActiveTab('osint');
                  } else if (WHITE_LABEL_PLATFORMS.some(wp => wp.id === platform.id)) {
                    setSelectedWhiteLabel(platform);
                    setActiveTab('whitelabel');
                  } else {
                    setActiveTab('table');
                  }
                }}
              />
            </motion.div>
          )}

          {activeTab === 'table' && (
            <motion.div
              key="table"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <PlatformTable platforms={PLATFORMS} />
            </motion.div>
          )}

          {activeTab === 'whitelabel' && (
            <motion.div
              key="whitelabel"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedWhiteLabel ? (
                <PlatformDetail
                  platform={selectedWhiteLabel}
                  onBack={() => setSelectedWhiteLabel(null)}
                />
              ) : (
                <WhiteLabelCatalogView
                  platforms={WHITE_LABEL_PLATFORMS}
                  onSelect={setSelectedWhiteLabel}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'llm' && (
            <motion.div
              key="llm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedLLM ? (
                <PlatformDetail 
                  platform={selectedLLM} 
                  onBack={() => setSelectedLLM(null)} 
                />
              ) : (
                <LLMPlatformCards 
                  platforms={LLM_PLATFORMS} 
                  onSelect={setSelectedLLM} 
                />
              )}
            </motion.div>
          )}

          {activeTab === 'llmglossary' && (
            <motion.div
              key="llmglossary"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <LLMGlossary 
                onSelectModelRunner={() => {
                  setActiveTab('llm');
                }}
              />
            </motion.div>
          )}

          {activeTab === 'uncensored' && (
            <motion.div
              key="uncensored"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <UncensoredModelsSection
                onSelectEngineRunner={() => {
                  setSelectedLLM(null);
                  setActiveTab('llm');
                }}
              />
            </motion.div>
          )}

          {activeTab === 'archadvisor' && (
            <motion.div
              key="archadvisor"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ArchitectureAdvisor />
            </motion.div>
          )}

          {activeTab === 'bestpractices' && (
            <motion.div
              key="bestpractices"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <BestPractices />
            </motion.div>
          )}

          {activeTab === 'devstacks' && (
            <motion.div
              key="devstacks"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <DevStackTable />
            </motion.div>
          )}

          {activeTab === 'nocode' && (
            <motion.div
              key="nocode"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <NoCodeSection />
            </motion.div>
          )}

          {activeTab === 'virtualization' && (
            <motion.div
              key="virtualization"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedVirt ? (
                <PlatformDetail 
                  platform={selectedVirt} 
                  onBack={() => setSelectedVirt(null)} 
                />
              ) : (
                <PlatformTable 
                  platforms={VIRTUALIZATION_PLATFORMS} 
                  onSelect={setSelectedVirt}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'distros' && (
            <motion.div
              key="distros"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedDistro ? (
                <PlatformDetail 
                  platform={selectedDistro} 
                  onBack={() => setSelectedDistro(null)} 
                />
              ) : (
                <DistroCatalogView 
                  platforms={DISTRO_PLATFORMS} 
                  onSelect={setSelectedDistro}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'aios' && (
            <motion.div
              key="aios"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedAiOs ? (
                <PlatformDetail 
                  platform={selectedAiOs} 
                  onBack={() => setSelectedAiOs(null)} 
                />
              ) : (
                <AiOsCatalogView 
                  platforms={AI_OS_PLATFORMS} 
                  onSelect={setSelectedAiOs}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'apphosts' && (
            <motion.div
              key="apphosts"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedAppHost ? (
                <PlatformDetail 
                  platform={selectedAppHost} 
                  onBack={() => setSelectedAppHost(null)} 
                />
              ) : (
                <AppHostsCatalogView 
                  platforms={APP_HOSTS_PLATFORMS} 
                  onSelect={setSelectedAppHost}
                />
              )}
            </motion.div>
          )}

          {activeTab === 'agents' && (
            <motion.div
              key="agents"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedAgent ? (
                <PlatformDetail 
                  platform={selectedAgent} 
                  onBack={() => setSelectedAgent(null)} 
                />
              ) : (
                <AgentsCatalogView 
                  platforms={AGENT_PLATFORMS} 
                  onSelect={setSelectedAgent} 
                />
              )}
            </motion.div>
          )}

          {activeTab === 'osint' && (
            <motion.div
              key="osint"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedOsint ? (
                <PlatformDetail 
                  platform={selectedOsint} 
                  onBack={() => setSelectedOsint(null)} 
                />
              ) : (
                <OsintCatalogView 
                  platforms={OSINT_PLATFORMS} 
                  onSelect={setSelectedOsint} 
                />
              )}
            </motion.div>
          )}

          {activeTab === 'hardware' && (
            <motion.div
              key="hardware"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <HardwareSimulator />
            </motion.div>
          )}

          {activeTab === 'vault' && (
            <motion.div
              key="vault"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <VaultManagerView />
            </motion.div>
          )}

          {activeTab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <SummarySection />
            </motion.div>
          )}

          {activeTab === 'favorites' && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <FavoritesSection onNavigate={handleGlobalSearchNavigate} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Info */}
        <footer className="mt-24 pt-12 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h4 className="text-zinc-100 font-bold flex items-center gap-2.5">
              <ChimeraEmblem variant="crest" className="w-6 h-6" /> Chimera Sovereign Hub
            </h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Ecossistema integrado com Advisor agêntico, espelhamento local setorizado em HD e execução controlada em hosts locais ou remotos via SSH.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-zinc-100 font-bold">Hardware Hub</h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Todos os requisitos foram testados em arquiteturas ARM64 (Raspberry Pi 5/6) e x86_64. SSD é altamente recomendado para bancos de dados.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-zinc-100 font-bold">Privacidade</h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Este hub não coleta dados. Todos os links apontam para repositórios oficiais. Use VPN ou Zero Trust para expor seus serviços.
            </p>
          </div>
        </footer>
      </main>

      <TerminalPanel 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
      />

      <ComparisonBar onTriggerCompareView={() => setActiveTab('comparison')} />
    </div>
    </ErrorBoundary>
  );
}
