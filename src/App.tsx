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
import { Server, LayoutDashboard, BookOpen, Github, Info, Sparkles, Tag, Gauge, Layers, Code2, Zap, Terminal as TerminalIcon, Star, Cpu, Monitor, Settings, ChevronDown, GitCompare, CheckCircle2, ShieldOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from './data';
import { VIRTUALIZATION_PLATFORMS } from './virtualizationData';
import { DISTRO_PLATFORMS } from './distroData';
import { AI_OS_PLATFORMS } from './aiOsData';
import { APP_HOSTS_PLATFORMS } from './appHostsData';
import { AGENT_PLATFORMS } from './agentsData';
import { DistroCatalogView } from './components/DistroCatalogView';
import { AiOsCatalogView } from './components/AiOsCatalogView';
import { AppHostsCatalogView } from './components/AppHostsCatalogView';
import { WhiteLabelCatalogView } from './components/WhiteLabelCatalogView';
import { AgentsCatalogView } from './components/AgentsCatalogView';
import { Platform } from './types';
import { GlobalSearch } from './components/GlobalSearch';
import { FavoritesSection } from './components/FavoritesSection';
import { ComparisonBar } from './components/ComparisonBar';
import { ComparisonPanel } from './components/ComparisonPanel';
import { useComparison } from './components/ComparisonContext';

export default function App() {
  const [activeTab, setActiveTab] = useState<'table' | 'whitelabel' | 'llm' | 'llmglossary' | 'uncensored' | 'stack' | 'devstacks' | 'nocode' | 'virtualization' | 'distros' | 'aios' | 'apphosts' | 'hardware' | 'summary' | 'favorites' | 'agents' | 'comparison' | 'archadvisor' | 'bestpractices'>('table');
  const [selectedWhiteLabel, setSelectedWhiteLabel] = useState<Platform | null>(null);
  const [selectedLLM, setSelectedLLM] = useState<Platform | null>(null);
  const [selectedStack, setSelectedStack] = useState<Platform | null>(null);
  const [selectedVirt, setSelectedVirt] = useState<Platform | null>(null);
  const [selectedDistro, setSelectedDistro] = useState<Platform | null>(null);
  const [selectedAiOs, setSelectedAiOs] = useState<Platform | null>(null);
  const [selectedAppHost, setSelectedAppHost] = useState<Platform | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<Platform | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [dropdownOffset, setDropdownOffset] = useState<number>(0);

  const navRef = React.useRef<HTMLElement>(null);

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
      id: 'utilitarios',
      label: 'Utilitários',
      icon: <Settings className="w-4 h-4 text-emerald-500" />,
      tabs: [
        { id: 'hardware', label: 'Hardware Hub', icon: <Gauge className="w-3.5 h-3.5" />, description: 'Simulador e calculadora de recursos' },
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
    if (tab === 'llmglossary') setActiveTab('llmglossary');
    if (tab === 'uncensored') setActiveTab('uncensored');
  };

  useEffect(() => {
    const handleOpenTerminal = () => setIsTerminalOpen(true);
    window.addEventListener('terminal:open', handleOpenTerminal);
    return () => window.removeEventListener('terminal:open', handleOpenTerminal);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-zinc-800 overflow-x-auto md:overflow-visible no-scrollbar">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8 min-w-max">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Server className="text-zinc-950 w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight text-lg text-emerald-500">Chimera <span className="text-zinc-100">Host Hub</span></span>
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
                    <ChevronDown className={`w-3.5 h-3.5 opacity-60 transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`} />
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
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-medium">
            <Sparkles className="w-3.5 h-3.5" /> Atualizado Dezembro 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] max-w-3xl">
            Domine sua infraestrutura <span className="text-zinc-500 italic font-serif font-light">self-hosted.</span>
          </h1>
          <p className="text-zinc-500 text-lg max-w-xl leading-relaxed">
            O guia definitivo para as {PLATFORMS.length} plataformas self-hosted, motores LLM híbridos, modelos sem recusa e agentes mais relevantes de 2026.
          </p>
          <div className="pt-4 max-w-2xl">
            <GlobalSearch onNavigate={handleGlobalSearchNavigate} />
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
            <h4 className="text-zinc-100 font-bold flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-500" /> Nota de 2026
            </h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Priorize as top 15 plataformas para uso em produção. Plataformas como Turu Host e Aura PaaS possuem documentação limitada e devem ser testadas em ambientes isolados.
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
