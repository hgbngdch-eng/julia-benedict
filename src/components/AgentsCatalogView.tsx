import React, { useMemo, useState } from 'react';
import { Platform } from '../types';
import { AGENT_META, AgentCategory } from '../agentsData';
import {
  Cpu,
  Search,
  Terminal,
  Copy,
  Check,
  Network,
  Code2,
  Wrench,
  Globe,
  Database,
  Bot,
  Layout,
  BookOpen,
  Download,
  Github,
  Mic,
} from 'lucide-react';

type AgentFilterKey = 'all' | AgentCategory;

interface CategoryMeta {
  key: AgentFilterKey;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  accentClass: string;
  activeBtnClass: string;
}

const AGENT_CATEGORIES: CategoryMeta[] = [
  {
    key: 'all',
    label: 'Todos (Stack Completo)',
    description: 'Catálogo completo de interfaces agênticas (Web/Desktop), frameworks multi-agente, coding CLIs, browser/computer-use, RAG e observabilidade.',
    icon: Bot,
    accentClass: 'text-emerald-400',
    activeBtnClass: 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20',
  },
  {
    key: 'ui',
    label: 'Interfaces Agênticas & UIs',
    description: 'Workspaces Web, apps Desktop, Agentic OS e estúdios visuais (Brahma AI Evo, Locally Uncensored, Nod, ElizaOS, Goose Desktop, OpenCode, AnythingLLM, Coze Studio, Onyx, Khoj, CopilotKit, Open WebUI, LibreChat, LobeChat, Chatbox, SillyTavern).',
    icon: Layout,
    accentClass: 'text-cyan-400',
    activeBtnClass: 'bg-cyan-500 text-zinc-950 border-cyan-400 shadow-lg shadow-cyan-500/20',
  },
  {
    key: 'jarvis',
    label: 'JARVIS & Voz Pessoal',
    description: 'Assistentes pessoais estilo JARVIS, Voice OS e companions multimodais de alto respaldo (Hermes Agent ~275k★, Project AIRI ~52k★, Eigent ~16k★, Leon AI ~16k★, 01 OS, Open-LLM-VTuber, Pipecat, LiveKit Agents, OpenVoiceOS, AILIS, Fullstack Agent, Piper TTS).',
    icon: Mic,
    accentClass: 'text-teal-400',
    activeBtnClass: 'bg-teal-500 text-zinc-950 border-teal-400 shadow-lg shadow-teal-500/20',
  },
  {
    key: 'multiagent',
    label: 'Frameworks Multi-Agent',
    description: 'Orquestradores e runtimes para equipes de agentes cooperativos, grafos cíclicos e fluxos de longa duração (CrewAI, LangGraph, AutoGen, DeerFlow, CAMEL-AI, MetaGPT, Google ADK, OpenAI Agents SDK, Agency Swarm).',
    icon: Network,
    accentClass: 'text-indigo-400',
    activeBtnClass: 'bg-indigo-500 text-zinc-950 border-indigo-400 shadow-lg shadow-indigo-500/20',
  },
  {
    key: 'coding',
    label: 'Coding CLI & IDE Agents',
    description: 'Agentes de terminal e extensões de IDE com diffs supervisionados, LSP e MCP (Claude Code, Codex CLI, Gemini CLI, Roo Code, Kilo Code, Cline, Goose, Aider, OpenCode, SWE-agent, Plandex, OpenHands).',
    icon: Code2,
    accentClass: 'text-amber-400',
    activeBtnClass: 'bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20',
  },
  {
    key: 'toolrag',
    label: 'Tool Calling, MCP & RAG',
    description: 'Protocolos universais, SDKs tipados e pipelines de RAG com ferramentas (MCP, Agno/Phidata, PydanticAI, Haystack, Strands, Semantic Kernel, n8n AI).',
    icon: Wrench,
    accentClass: 'text-sky-400',
    activeBtnClass: 'bg-sky-500 text-zinc-950 border-sky-400 shadow-lg shadow-sky-500/20',
  },
  {
    key: 'browser',
    label: 'Browser & Computer-Use',
    description: 'Motores de navegação web e operação autônoma de SO via DOM, Playwright, UIA e visão computacional (Browser-Use, Skyvern, Stagehand, Nanobrowser, Agent S, Microsoft UFO², Cua, OmniParser v2).',
    icon: Globe,
    accentClass: 'text-rose-400',
    activeBtnClass: 'bg-rose-500 text-zinc-950 border-rose-400 shadow-lg shadow-rose-500/20',
  },
  {
    key: 'memory',
    label: 'Memória, Tracing & Evals',
    description: 'Persistência de longo prazo, telemetria, observabilidade e avaliação de agentes em produção (Letta/MemGPT, Langfuse, AgentOps, Smolagents).',
    icon: Database,
    accentClass: 'text-purple-400',
    activeBtnClass: 'bg-purple-500 text-zinc-950 border-purple-400 shadow-lg shadow-purple-500/20',
  },
  {
    key: 'autonomous',
    label: 'Agentes Autônomos & Deep Research',
    description: 'Agentes autônomos generalistas, executores locais e pesquisadores profundos em sandbox (OpenManus, Kortix Suna, OWL CAMEL, AgenticSeek, II-Agent, GPT-Researcher, Open Deep Research, Tongyi DeepResearch, LocalAGI, SuperAGI, Open Interpreter, Agent Zero, AutoGPT).',
    icon: Cpu,
    accentClass: 'text-orange-400',
    activeBtnClass: 'bg-orange-500 text-zinc-950 border-orange-400 shadow-lg shadow-orange-500/20',
  },
];

interface AgentsCatalogViewProps {
  platforms: Platform[];
  onSelect: (platform: Platform) => void;
}

export const AgentsCatalogView: React.FC<AgentsCatalogViewProps> = ({ platforms, onSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<AgentFilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<AgentFilterKey, number> = {
      all: platforms.length,
      ui: 0,
      jarvis: 0,
      multiagent: 0,
      coding: 0,
      toolrag: 0,
      browser: 0,
      memory: 0,
      autonomous: 0,
    };
    for (const p of platforms) {
      const meta = AGENT_META[p.id];
      const cat = meta?.category;
      if (cat && map[cat] !== undefined) {
        map[cat]++;
      }
      if (meta?.secondaryCategories) {
        for (const sec of meta.secondaryCategories) {
          if (sec !== cat && map[sec] !== undefined) {
            map[sec]++;
          }
        }
      }
    }
    return map;
  }, [platforms]);

  const activeMeta = AGENT_CATEGORIES.find((c) => c.key === selectedCategory) || AGENT_CATEGORIES[0];
  const ActiveIcon = activeMeta.icon;

  const filteredPlatforms = useMemo(() => {
    return platforms.filter((p) => {
      const meta = AGENT_META[p.id];
      const matchesCat =
        selectedCategory === 'all' ||
        meta?.category === selectedCategory ||
        Boolean(meta?.secondaryCategories?.includes(selectedCategory));
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q) ||
        p.targetAudience.toLowerCase().includes(q) ||
        (meta?.tagline && meta.tagline.toLowerCase().includes(q)) ||
        (p.subcategories && p.subcategories.some((s) => s.toLowerCase().includes(q)));
      return matchesCat && matchesSearch;
    });
  }, [platforms, selectedCategory, searchQuery]);

  const handleCopyCmd = (cmd: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Category Tabs Strip */}
      <div className="bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 space-y-4 shadow-xl">
        <div className="flex flex-wrap gap-2">
          {AGENT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.key;
            const count = counts[cat.key];

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  isActive
                    ? cat.activeBtnClass
                    : 'bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-black/20 text-zinc-950 font-extrabold' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description Banner */}
        <div className="flex items-start gap-3 bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5">
          <div className={`p-2 rounded-lg bg-zinc-950 border border-zinc-800 ${activeMeta.accentClass}`}>
            <ActiveIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-100">{activeMeta.label}</h3>
            <p className="text-xs text-zinc-400 mt-0.5">{activeMeta.description}</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative bg-zinc-950 p-4 rounded-2xl border border-zinc-800 shadow-xl">
        <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar interfaces agênticas e frameworks por nome, MCP, IDE, browser, observabilidade..."
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-all"
        />
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlatforms.map((p) => {
          const meta = AGENT_META[p.id];
          const hasCommand = p.installCommand;
          const isCopied = copiedId === p.id;

          return (
            <div
              key={p.id}
              onClick={() => onSelect(p)}
              className="bg-zinc-950/90 border border-zinc-800/80 hover:border-emerald-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5 cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      {meta?.tagline || 'Agente de IA'}
                    </span>
                    <h4 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors mt-1">
                      {p.name}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                    {p.difficulty}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {p.focus}
                </p>

                {p.subcategories && p.subcategories.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub}
                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900/90 border border-zinc-800/80 text-zinc-500"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-4 mt-4 border-t border-zinc-900">
                {hasCommand && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-between bg-zinc-900/80 border border-zinc-800/80 rounded-xl px-3 py-2 text-xs font-mono text-zinc-300"
                  >
                    <div className="flex items-center gap-2 truncate mr-2">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{p.installCommand}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopyCmd(p.installCommand!, p.id, e)}
                      className="p-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors shrink-0 cursor-pointer"
                      title="Copiar comando"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-1.5">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-800/80 transition-colors text-[10px] font-bold"
                        title="Repositório GitHub"
                      >
                        <Github className="w-3 h-3" /> Repo
                      </a>
                    )}
                    {p.docsUrl && (
                      <a
                        href={p.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 transition-colors text-[10px] font-bold"
                        title="Documentação Oficial"
                      >
                        <BookOpen className="w-3 h-3" /> Docs
                      </a>
                    )}
                    {p.downloadUrl && (
                      <a
                        href={p.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-colors text-[10px] font-bold"
                        title="Download / Releases"
                      >
                        <Download className="w-3 h-3" /> Baixar
                      </a>
                    )}
                  </div>
                  <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform shrink-0">
                    Ver Guia →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
