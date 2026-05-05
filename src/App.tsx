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
import { Server, LayoutDashboard, BookOpen, Github, Info, Sparkles, Tag, Gauge, Layers, Code2, Zap, Terminal as TerminalIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLATFORMS, WHITE_LABEL_PLATFORMS, LLM_PLATFORMS, STACK_PLATFORMS } from './data';
import { VIRTUALIZATION_PLATFORMS } from './virtualizationData';
import { DISTRO_PLATFORMS } from './distroData';
import { Platform } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'table' | 'whitelabel' | 'llm' | 'stack' | 'devstacks' | 'nocode' | 'virtualization' | 'distros' | 'hardware' | 'summary'>('table');
  const [selectedLLM, setSelectedLLM] = useState<Platform | null>(null);
  const [selectedStack, setSelectedStack] = useState<Platform | null>(null);
  const [selectedVirt, setSelectedVirt] = useState<Platform | null>(null);
  const [selectedDistro, setSelectedDistro] = useState<Platform | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleOpenTerminal = () => setIsTerminalOpen(true);
    window.addEventListener('terminal:open', handleOpenTerminal);
    return () => window.removeEventListener('terminal:open', handleOpenTerminal);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-zinc-800 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8 min-w-max">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Server className="text-zinc-950 w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight text-lg text-emerald-500">Chimera <span className="text-zinc-100">Host Hub</span></span>
          </div>
          
          <div className="flex items-center gap-1 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            <button 
              onClick={() => setActiveTab('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'table' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Tabela
            </button>
            <button 
              onClick={() => setActiveTab('llm')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'llm' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Sparkles className="w-3.5 h-3.5" /> LLM
            </button>
            <button 
              onClick={() => setActiveTab('nocode')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'nocode' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Zap className="w-3.5 h-3.5" /> No-Code
            </button>
            <button 
              onClick={() => setActiveTab('hardware')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'hardware' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Gauge className="w-3.5 h-3.5" /> Hardware Hub
            </button>
            <button 
              onClick={() => setActiveTab('whitelabel')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'whitelabel' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Tag className="w-3.5 h-3.5" /> White Labels
            </button>
            <button 
              onClick={() => setActiveTab('stack')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'stack' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Layers className="w-3.5 h-3.5" /> Stacks
            </button>
            <button 
              onClick={() => setActiveTab('devstacks')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'devstacks' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Code2 className="w-3.5 h-3.5" /> Dev
            </button>
            <button 
              onClick={() => setActiveTab('virtualization')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'virtualization' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Server className="w-3.5 h-3.5" /> Virtualização
            </button>
            <button 
              onClick={() => setActiveTab('summary')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'summary' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Resumo
            </button>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3" /> Atualizado Março 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] max-w-3xl">
            Domine sua infraestrutura <span className="text-zinc-500 italic font-serif font-light">self-hosted.</span>
          </h1>
          <p className="text-zinc-500 text-lg max-w-xl leading-relaxed">
            O guia definitivo para as 33 plataformas mais influentes de 2026. Armazene, organize e automatize seu homelab ou empresa.
          </p>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="px-6 max-w-7xl mx-auto pb-32">
        <AnimatePresence mode="wait">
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
              <PlatformTable platforms={WHITE_LABEL_PLATFORMS} />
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

          {activeTab === 'stack' && (
            <motion.div
              key="stack"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {selectedStack ? (
                <PlatformDetail 
                  platform={selectedStack} 
                  onBack={() => setSelectedStack(null)} 
                />
              ) : (
                <LLMPlatformCards 
                  platforms={STACK_PLATFORMS} 
                  onSelect={setSelectedStack} 
                />
              )}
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
                <PlatformTable 
                  platforms={DISTRO_PLATFORMS} 
                  onSelect={setSelectedDistro}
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
    </div>
    </ErrorBoundary>
  );
}
