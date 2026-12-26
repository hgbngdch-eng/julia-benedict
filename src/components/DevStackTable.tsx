import React, { useState, useMemo, useEffect } from 'react';
import { DevStack, DEV_STACKS, RECOMMENDATIONS, IMPORTANT_TIPS, MODERN_ALTERNATIVES } from '../devStackData';
import { Search, Code2, Rocket, Briefcase, Lightbulb, Info, ChevronRight, Sparkles, Cpu, CheckCircle2, Terminal, BarChart3, Gauge, Monitor, Server, Zap, Settings, Package, Terminal as TerminalIcon, Github, Download, ExternalLink, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const DevStackTable: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedStack, setSelectedStack] = useState<DevStack | null>(null);
  const [hardwareTier, setHardwareTier] = useState<'low' | 'mid' | 'high'>('mid');
  const [density, setDensity] = useState<'compact' | 'comfortable'>(() => {
    return (localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable') || 'comfortable';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('chimera_table_density') as 'compact' | 'comfortable';
      if (stored) setDensity(stored);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const filteredStacks = useMemo(() => {
    return DEV_STACKS.filter(s => 
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.technologies.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="w-full space-y-12">
      <AnimatePresence mode="wait">
        {!selectedStack ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            {/* Header Info */}
            <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
                <Sparkles className="w-4 h-4" /> Guia de Stacks 2026
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
                Lista completa das stacks de desenvolvimento mais aplicáveis para transformar Google Drive ou Dropbox em um backend de armazenamento de arquivos (Supabase Storage personalizado).
              </p>
            </div>

            {/* Search & Density Control */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar por stack, tecnologia ou categoria..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 bg-zinc-950 p-2.5 rounded-2xl border border-zinc-800 w-full lg:w-auto justify-between lg:justify-end">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-1.5">
                  <List className="w-3.5 h-3.5 text-zinc-500" /> Densidade:
                </span>
                <div className="flex bg-zinc-900/50 rounded-xl p-1 border border-zinc-800">
                  <button
                    onClick={() => {
                      setDensity('compact');
                      localStorage.setItem('chimera_table_density', 'compact');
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
              <div className={`grid grid-cols-[1.2fr_1.5fr_1.5fr_1.5fr_40px] gap-4 ${density === 'compact' ? 'p-3' : 'p-5'} border-b border-zinc-800 bg-zinc-900/50 text-[10px] uppercase tracking-widest font-black text-zinc-500`}>
                <div>Stack</div>
                <div>Tecnologias</div>
                <div>Vantagens</div>
                <div>Dificuldade</div>
                <div></div>
              </div>

              <div className="divide-y divide-zinc-800/50">
                {filteredStacks.map((stack) => (
                  <div 
                    key={stack.id} 
                    onClick={() => setSelectedStack(stack)}
                    className="group hover:bg-zinc-900/30 transition-all cursor-pointer"
                  >
                    <div className={`grid grid-cols-[1.2fr_1.5fr_1.5fr_1.5fr_40px] gap-4 ${density === 'compact' ? 'py-2.5 px-3' : 'p-5'} items-center`}>
                      <div className="space-y-1">
                        <div className="font-bold text-zinc-100 text-sm flex items-center gap-2">
                          {stack.name}
                        </div>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-500 text-[9px] font-bold uppercase tracking-wider">
                          {stack.category}
                        </span>
                      </div>
                      <div className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{stack.technologies}</div>
                      <div className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{stack.advantages}</div>
                      <div>
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                          stack.difficulty === 'Fácil' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                          stack.difficulty === 'Médio' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                          'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}>
                          {stack.difficulty}
                        </span>
                      </div>
                      <div className="flex justify-end">
                        <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modern Alternatives */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" /> Stacks Modernas / Alternativas
                </h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Clique para detalhes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MODERN_ALTERNATIVES.map((alt) => (
                  <div 
                    key={alt.id} 
                    onClick={() => setSelectedStack(alt)}
                    className="group p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/50 transition-all cursor-pointer space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-emerald-500" />
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                    </div>
                    <div className="space-y-1">
                      <div className="font-bold text-zinc-100 text-sm group-hover:text-emerald-400 transition-colors">{alt.name}</div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{alt.category}</div>
                    </div>
                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{alt.advantages}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommendations */}
            <section className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Rocket className="w-5 h-5 text-emerald-500" /> Recomendações por Tipo de Projeto
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {RECOMMENDATIONS.map((rec, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-all" />
                    
                    <div className="space-y-2 relative">
                      <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500">{rec.type}</div>
                      <div className="text-lg font-bold text-zinc-100 leading-tight">{rec.stack}</div>
                    </div>

                    <div className="space-y-4 relative">
                      <div className="p-3 rounded-xl bg-black/30 border border-zinc-800/50 text-xs text-zinc-400 italic leading-relaxed">
                        "{rec.example}"
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {rec.metrics.map((m, j) => (
                          <div key={j} className="space-y-1">
                            <div className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{m.label}</div>
                            <div className="text-xs font-bold text-emerald-500">{m.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Important Tips */}
            <section className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" /> Dicas Importantes
              </h3>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-6">
                {IMPORTANT_TIPS.map((tip, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            {/* Detail Header */}
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setSelectedStack(null)}
                className="flex items-center gap-2 text-zinc-500 hover:text-zinc-100 transition-colors text-sm font-bold"
              >
                <ChevronRight className="w-4 h-4 rotate-180" /> Voltar para lista
              </button>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                <Code2 className="w-3 h-3" /> Stack Detalhada
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Info & Metrics */}
              <div className="lg:col-span-2 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold tracking-tighter">{selectedStack.name}</h2>
                  <p className="text-zinc-400 text-lg leading-relaxed">{selectedStack.advantages}</p>
                </div>

                {/* Metrics Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedStack.metrics.map((metric, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{metric.label}</span>
                        <span className="text-emerald-500 font-mono font-bold">{metric.value}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.value}%` }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Applicability Examples */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-emerald-500" /> Exemplos de Aplicabilidade
                  </h3>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-bold text-zinc-100">{selectedStack.applicabilities}</div>
                        <p className="text-zinc-500 text-sm leading-relaxed">{selectedStack.examples}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Installation & Management */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Package className="w-5 h-5 text-emerald-500" /> Guia de Instalação
                    </h3>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                      <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                        {selectedStack.installation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Settings className="w-5 h-5 text-emerald-500" /> Manipulação & Gestão
                    </h3>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                      <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                        {selectedStack.management}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Useful Commands */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-emerald-500" /> Banco de Comandos Úteis
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedStack.commands.map((cmd, i) => (
                      <div key={i} className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                        <div className="px-4 py-2 border-b border-zinc-800 bg-zinc-800/30 text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex justify-between items-center">
                          {cmd.title}
                          <button 
                            onClick={() => navigator.clipboard.writeText(cmd.cmd)}
                            className="text-emerald-500 hover:text-emerald-400 transition-colors"
                          >
                            Copiar
                          </button>
                        </div>
                        <div className="p-4 font-mono text-sm text-emerald-500 bg-black/50">
                          {cmd.cmd}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* External Links */}
                {(selectedStack.githubUrl || selectedStack.downloadUrl) && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <ExternalLink className="w-5 h-5 text-emerald-500" /> Links Externos
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedStack.githubUrl && (
                        <a 
                          href={selectedStack.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-all">
                            <Github className="w-5 h-5 text-zinc-100" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-zinc-100">Repositório GitHub</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Código Fonte</div>
                          </div>
                        </a>
                      )}
                      {selectedStack.downloadUrl && (
                        <a 
                          href={selectedStack.downloadUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-all">
                            <Download className="w-5 h-5 text-emerald-500" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-zinc-100">Download / Docs</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Instalação Oficial</div>
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Hardware Simulator */}
              <div className="space-y-8">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 sticky top-24">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm uppercase tracking-widest">
                    <Gauge className="w-4 h-4" /> Simulador de Hardware
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-zinc-500 text-xs leading-relaxed">
                      Estimativa de performance da stack baseada no nível do hardware (Local Server ou VPS).
                    </p>

                    <div className="flex p-1 bg-black rounded-xl border border-zinc-800">
                      {(['low', 'mid', 'high'] as const).map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setHardwareTier(tier)}
                          className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                            hardwareTier === tier ? 'bg-emerald-500 text-zinc-950' : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-6 pt-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                          {hardwareTier === 'low' ? <Monitor className="w-6 h-6 text-zinc-500" /> :
                           hardwareTier === 'mid' ? <Server className="w-6 h-6 text-emerald-500" /> :
                           <Cpu className="w-6 h-6 text-emerald-400 animate-pulse" />}
                        </div>
                        <div>
                          <div className="text-xs font-black uppercase tracking-widest text-zinc-500">
                            {hardwareTier === 'low' ? 'Low-End (Pi 4 / 2GB VPS)' :
                             hardwareTier === 'mid' ? 'Mid-End (Pi 5 / 8GB VPS)' :
                             'Hi-End (Xeon / 32GB+ Dedicated)'}
                          </div>
                          <div className="text-sm font-bold text-zinc-100">
                            {selectedStack.performance[hardwareTier]}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                          <span>Carga Estimada</span>
                          <span className="text-emerald-500">
                            {hardwareTier === 'low' ? '30%' : hardwareTier === 'mid' ? '75%' : '100%'}
                          </span>
                        </div>
                        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={false}
                            animate={{ width: hardwareTier === 'low' ? '30%' : hardwareTier === 'mid' ? '75%' : '100%' }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-zinc-800">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">
                      <TerminalIcon className="w-3 h-3" /> Acesso Remoto
                    </div>
                    <p className="text-[10px] text-zinc-500 mb-4">
                      Utilize o terminal SSH/FTP integrado para gerenciar sua stack diretamente no servidor.
                    </p>
                    <button 
                      onClick={() => window.dispatchEvent(new CustomEvent('terminal:open'))}
                      className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Abrir Terminal SSH/FTP
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
