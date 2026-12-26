import React, { useState, useMemo } from 'react';
import { PLATFORMS } from '../data';
import { WHITE_LABEL_PLATFORMS } from '../whiteLabelData';
import { LLM_PLATFORMS } from '../data';
import { LLM_MODELS_LIST } from '../llmData';
import { UNCENSORED_MODELS } from '../uncensoredModelsData';
import { VIRTUALIZATION_PLATFORMS } from '../virtualizationData';
import { DISTRO_PLATFORMS } from '../distroData';
import { AI_OS_PLATFORMS } from '../aiOsData';
import { APP_HOSTS_PLATFORMS } from '../appHostsData';
import { AGENT_PLATFORMS } from '../agentsData';
import { OSINT_PLATFORMS } from '../osintData';
import { NO_CODE_PLATFORMS } from '../noCodeData';
import { ALL_DEV_STACKS, DevStack } from '../devStackData';
import { Platform } from '../types';
import {
  Sparkles,
  ArrowRight,
  RefreshCw,
  Cpu,
  Server,
  Shield,
  Zap,
  Layers,
  Terminal,
  CheckCircle2,
  Award,
  Check,
  Brain,
  Bot,
  Tag,
  Monitor,
  Plug,
  Send,
  Download,
  Loader2,
  AlertCircle,
  HardDrive,
  SlidersHorizontal,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdvisorAgentChat } from './AdvisorAgentChat';
import { ChimeraEmblem } from './ChimeraEmblem';

interface Question {
  id: string;
  title: string;
  description: string;
  options: {
    value: string;
    label: string;
    desc: string;
    badge: string;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'workloadFocus',
    title: 'Qual é o foco principal do projeto?',
    description: 'O cérebro cruzará infraestrutura, stacks de código, white-labels e ecossistema de IA.',
    options: [
      { value: 'web-saas', label: 'SaaS / Portal Web Moderno', desc: 'Produtos multi-tenant, APIs rápidas, painéis e automações web.', badge: 'Web & SaaS' },
      { value: 'ai-rag', label: 'IA Privada, Chatbots & RAG', desc: 'Bases de conhecimento em PDFs, busca vetorial e modelos locais.', badge: 'IA & RAG' },
      { value: 'ai-agents', label: 'Agentes Autônomos & MCP', desc: 'Fluxos multi-agente, coding assistants, tool calling e automação.', badge: 'Agentes' },
      { value: 'enterprise', label: 'ERP / Corporativo Crítico', desc: 'Alta auditabilidade, RBAC, filas, bancos relacionais robustos.', badge: 'Enterprise' },
      { value: 'realtime', label: 'Tempo Real / Voz / IoT', desc: 'WebSockets massivos, telemetria, streaming ou agentes de voz.', badge: 'Real-Time' },
      { value: 'mobile-desktop', label: 'Mobile / Desktop Offline-First', desc: 'Apps nativos leves (Tauri/Flutter/Expo) com sync local.', badge: 'Client App' }
    ]
  },
  {
    id: 'aiRequirement',
    title: 'Qual o papel da Inteligência Artificial na arquitetura?',
    description: 'Define motores de inferência, modelos compatíveis, agentes e camadas de observabilidade.',
    options: [
      { value: 'none', label: 'Sem IA (Software Clássico)', desc: 'Foco puro em performance de backend, banco de dados e UI.', badge: 'Tradicional' },
      { value: 'rag-copilot', label: 'RAG & Copilot Integrado', desc: 'Embeddings, busca semântica e streaming em interface própria.', badge: 'RAG' },
      { value: 'multi-agent', label: 'Orquestração Agêntica + MCP', desc: 'Múltiplos agentes executando código, browser, APIs e workflows.', badge: 'Agêntico' },
      { value: 'uncensored', label: 'Modelos Sem Censura / Máxima Liberdade', desc: 'Execução local soberana com modelos abliterated ou sem recusa.', badge: 'Soberano' },
      { value: 'finetune', label: 'Fine-Tuning & Treinamento Custom', desc: 'Adaptação de pesos (LoRA/QLoRA/GRPO) e exportação GGUF.', badge: 'Treino' }
    ]
  },
  {
    id: 'hostingModel',
    title: 'Onde e como você pretende hospedar?',
    description: 'Cruza SO base, hypervisors, gerenciadores de containers e PaaS self-hosted.',
    options: [
      { value: 'homelab-easy', label: 'Homelab / Mini PC Simples', desc: 'Interface amigável em 1 clique para subir apps sem fricção.', badge: 'App Host' },
      { value: 'vps-paas', label: 'VPS / Cloud Self-Hosted (PaaS)', desc: 'Deploy estilo Vercel/Railway em servidor próprio com Docker.', badge: 'PaaS' },
      { value: 'cluster-virt', label: 'Hypervisor / Cluster K8s / VMs', desc: 'Isolamento por VMs, ZFS, alta disponibilidade e múltiplos nós.', badge: 'Infra HA' },
      { value: 'ai-workstation', label: 'Workstation / Servidor Dedicado GPU', desc: 'Kernel otimizado para CUDA/ROCm, drivers e serving de IA.', badge: 'AI Node' }
    ]
  },
  {
    id: 'gpuProfile',
    title: 'Qual a capacidade de Hardware / GPU disponível?',
    description: 'Dimensiona quantização, tamanho de modelo, containerização e carga de backend.',
    options: [
      { value: 'low-cpu', label: 'Low-End (2–4GB RAM / Pi / Sem GPU)', desc: 'Recursos enxutos: binários Go/Rust/HTMX ou inferência via API.', badge: '≤ 4GB RAM' },
      { value: 'mid-cpu-8vram', label: 'Mid-End (16–32GB RAM / GPU 8–12GB)', desc: 'Ótimo equilíbrio para SaaS Docker + modelos 7B–14B Q4.', badge: '8–12GB VRAM' },
      { value: 'high-24vram', label: 'High-End (64GB+ RAM / 24GB VRAM / Mac Max)', desc: 'RTX 3090/4090 ou Apple Silicon: modelos 32B–70B e RAG pesado.', badge: '24GB+ VRAM' },
      { value: 'cluster-gpu', label: 'Enterprise / Multi-GPU (48–160GB+ VRAM)', desc: 'A100/H100/Dual-GPU: vLLM/SGLang em cluster, treino e 70B+ FP8.', badge: 'Multi-GPU' }
    ]
  },
  {
    id: 'teamProfile',
    title: 'Qual o perfil técnico da equipe e velocidade desejada?',
    description: 'Equilibra soluções White-Label/No-Code prontas vs engenharia sob medida.',
    options: [
      { value: 'solo-fast', label: 'Solo / MVP Rápido (Reaproveitar Tudo)', desc: 'Prioriza White-Labels, No-Code e stacks baterias-inclusas.', badge: 'Velocidade' },
      { value: 'agile-team', label: 'Time Full-Stack Ágil (TS / Python)', desc: 'Tipagem moderna, SDKs produtivos e observabilidade rápida.', badge: 'Equilíbrio' },
      { value: 'senior-systems', label: 'Engenharia Sênior / Sistemas Críticos', desc: 'Controle total de memória, tipagem estrita e arquitetura robusta.', badge: 'Rigor' }
    ]
  }
];

type LlmProviderPreset = 'llamacpp' | 'ollama' | 'lmstudio' | 'vllm' | 'custom';

const PROVIDER_PRESETS: Record<LlmProviderPreset, { label: string; url: string; model: string; hint: string }> = {
  llamacpp: {
    label: 'llama.cpp (llama-server)',
    url: 'http://localhost:8080/v1/chat/completions',
    model: 'local-model',
    hint: 'Inicie com: llama-server -m modelo.gguf --port 8080 --host 0.0.0.0'
  },
  ollama: {
    label: 'Ollama (OpenAI Compat)',
    url: 'http://localhost:11434/v1/chat/completions',
    model: 'qwen2.5:14b',
    hint: 'Permita CORS com: OLLAMA_ORIGINS="*" ollama serve'
  },
  lmstudio: {
    label: 'LM Studio Server',
    url: 'http://localhost:1234/v1/chat/completions',
    model: 'loaded-model',
    hint: 'Ative Local Server + Enable CORS nas configurações do LM Studio'
  },
  vllm: {
    label: 'vLLM / SGLang',
    url: 'http://localhost:8000/v1/chat/completions',
    model: 'Qwen/Qwen2.5-14B-Instruct',
    hint: 'Inicie com --allowed-origins \'["*"]\' se acessar direto do navegador'
  },
  custom: {
    label: 'Endpoint OpenAI-Compatível',
    url: 'http://localhost:4000/v1/chat/completions',
    model: 'default',
    hint: 'Compatível com LiteLLM Proxy, LocalAI, TabbyAPI, Aphrodite ou gateway privado'
  }
};

interface ScoredItem<T> {
  item: T;
  score: number;
  reasons: string[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9+.#-]+/)
    .filter(t => t.length >= 2);
}

function textMatchScore(haystack: string, keywords: string[]): { hits: number; matched: string[] } {
  if (!keywords.length) return { hits: 0, matched: [] };
  const norm = haystack.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const matched: string[] = [];
  for (const kw of keywords) {
    if (norm.includes(kw)) matched.push(kw);
  }
  return { hits: matched.length, matched };
}

export const ArchitectureAdvisor: React.FC = () => {
  const [advisorMode, setAdvisorMode] = useState<'blueprint' | 'agent-chat'>('agent-chat');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [briefing, setBriefing] = useState<string>('');
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Optional external/local LLM provider state
  const [showLlmPanel, setShowLlmPanel] = useState(false);
  const [providerPreset, setProviderPreset] = useState<LlmProviderPreset>('llamacpp');
  const [llmEndpoint, setLlmEndpoint] = useState(PROVIDER_PRESETS.llamacpp.url);
  const [llmModel, setLlmModel] = useState(PROVIDER_PRESETS.llamacpp.model);
  const [llmToken, setLlmToken] = useState('');
  const [llmStatus, setLlmStatus] = useState<'idle' | 'testing' | 'connected' | 'error'>('idle');
  const [llmStatusMsg, setLlmStatusMsg] = useState('');
  const [llmPrompt, setLlmPrompt] = useState('');
  const [llmLoading, setLlmLoading] = useState(false);
  const [llmMessages, setLlmMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);

  const totalCatalogSize = useMemo(() => (
    PLATFORMS.length +
    VIRTUALIZATION_PLATFORMS.length +
    DISTRO_PLATFORMS.length +
    AI_OS_PLATFORMS.length +
    APP_HOSTS_PLATFORMS.length +
    WHITE_LABEL_PLATFORMS.length +
    LLM_PLATFORMS.length +
    LLM_MODELS_LIST.length +
    UNCENSORED_MODELS.length +
    AGENT_PLATFORMS.length +
    OSINT_PLATFORMS.length +
    NO_CODE_PLATFORMS.length +
    ALL_DEV_STACKS.length
  ), []);

  const handleOptionSelect = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleQuickAnalyze = () => {
    setAnswers(prev => ({
      workloadFocus: prev.workloadFocus || 'ai-rag',
      aiRequirement: prev.aiRequirement || 'rag-copilot',
      hostingModel: prev.hostingModel || 'vps-paas',
      gpuProfile: prev.gpuProfile || 'mid-cpu-8vram',
      teamProfile: prev.teamProfile || 'agile-team',
    }));
    setShowResult(true);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
    setLlmMessages([]);
  };

  const handlePresetChange = (preset: LlmProviderPreset) => {
    setProviderPreset(preset);
    setLlmEndpoint(PROVIDER_PRESETS[preset].url);
    setLlmModel(PROVIDER_PRESETS[preset].model);
    setLlmStatus('idle');
    setLlmStatusMsg('');
  };

  // =====================================================================
  // CROSS-APP DETERMINISTIC BRAIN (Cruzamento de toda a base de dados)
  // =====================================================================
  const blueprint = useMemo(() => {
    if (!showResult) return null;

    const keywords = tokenize(briefing);
    const hasAI = answers.aiRequirement !== 'none' || answers.workloadFocus === 'ai-rag' || answers.workloadFocus === 'ai-agents' ||
      keywords.some(k => ['ia', 'ai', 'llm', 'rag', 'agente', 'agent', 'mcp', 'ollama', 'vllm', 'modelo', 'chatbot'].includes(k));

    // 1. Score Dev & AI Stacks
    const scoredStacks: ScoredItem<DevStack>[] = ALL_DEV_STACKS.map(stack => {
      let score = 45;
      const reasons: string[] = [];

      const isAiStack = stack.stackDomain === 'ai';
      if (hasAI && isAiStack) {
        score += 20;
        reasons.push('Stack especializada para engenharia e produção com IA');
      } else if (!hasAI && !isAiStack) {
        score += 18;
        reasons.push('Stack focada em desenvolvimento tradicional sem overhead de IA');
      }

      if (answers.workloadFocus === 'web-saas' && (stack.category === 'JavaScript/TypeScript' || stack.category === 'Modern Web' || stack.category === 'Edge & Serverless' || stack.id === 'vercel-ai-pgvector')) {
        score += 22;
        reasons.push('Otimizada para SaaS web moderno e entregas rápidas');
      }
      if (answers.workloadFocus === 'ai-rag' && (stack.category === 'RAG & Vetores' || stack.id === 'local-rag-ollama-stack' || stack.id === 'vercel-ai-pgvector')) {
        score += 28;
        reasons.push('Arquitetura RAG completa com embeddings e busca vetorial');
      }
      if (answers.workloadFocus === 'ai-agents' && (stack.category === 'Agentes & MCP' || stack.id === 'litellm-langfuse-llmops')) {
        score += 30;
        reasons.push('Projetada para agentes stateful, MCP e observabilidade');
      }
      if (answers.workloadFocus === 'enterprise' && (stack.category === 'Enterprise' || stack.id === 'litellm-langfuse-llmops' || stack.id === 'nestjs-react')) {
        score += 26;
        reasons.push('Padrões enterprise, tipagem estrita e alta auditabilidade');
      }
      if (answers.workloadFocus === 'realtime' && (stack.id === 'phoenix-liveview' || stack.id === 'livekit-voice-agents' || stack.id === 'go-react' || stack.id === 'bun-elysia-drizzle')) {
        score += 32;
        reasons.push('Baixíssima latência e concorrência nativa em tempo real');
      }
      if (answers.workloadFocus === 'mobile-desktop' && (stack.category === 'Mobile' || stack.category === 'Desktop')) {
        score += 38;
        reasons.push('Experiência nativa multiplataforma para cliente final');
      }

      if (answers.aiRequirement === 'finetune' && stack.id === 'unsloth-axolotl-finetune') {
        score += 40;
        reasons.push('Pipeline otimizado para SFT/DPO/GRPO e exportação GGUF');
      }
      if (answers.aiRequirement === 'uncensored' && stack.id === 'local-rag-ollama-stack') {
        score += 28;
        reasons.push('Execução 100% local/air-gapped sem bloqueios de API');
      }

      if (answers.gpuProfile === 'low-cpu') {
        if (['go-templ-htmx-sqlite', 'rust-axum', 'hono-edge-d1', 'bun-elysia-drizzle', 'django-htmx', 'tauri-react'].includes(stack.id)) {
          score += 20;
          reasons.push('Consumo mínimo de RAM/CPU para hardware enxuto');
        } else if (stack.id === 'ray-sglang-k8s-serving' || stack.id === 'springboot-angular') {
          score -= 25;
        }
      } else if (answers.gpuProfile === 'cluster-gpu' && stack.id === 'ray-sglang-k8s-serving') {
        score += 30;
        reasons.push('Escala inferência multi-GPU com RadixAttention e Ray');
      }

      if (answers.teamProfile === 'solo-fast' && stack.difficulty === 'Fácil') {
        score += 15;
        reasons.push('Curva de aprendizado rápida com baterias inclusas');
      } else if (answers.teamProfile === 'senior-systems' && stack.difficulty === 'Difícil') {
        score += 15;
        reasons.push('Máximo controle arquitetural e segurança em compilação');
      }

      const match = textMatchScore(`${stack.name} ${stack.technologies} ${stack.applicabilities} ${stack.category}`, keywords);
      if (match.hits > 0) {
        score += Math.min(25, match.hits * 9);
        reasons.push(`Alinhamento direto com termos do briefing (${match.matched.slice(0, 3).join(', ')})`);
      }

      return {
        item: stack,
        score: Math.min(100, Math.max(20, score)),
        reasons: reasons.slice(0, 3)
      };
    }).sort((a, b) => b.score - a.score);

    // 2. Score Infrastructure Layer (PaaS + Virt + OS/AI OS)
    const rawInfraPool: (Platform & { layerType: string })[] = [
      ...PLATFORMS.map(p => ({ ...p, layerType: 'PaaS / Gerenciador' })),
      ...APP_HOSTS_PLATFORMS.map(p => ({ ...p, layerType: 'App Host Integrado' })),
      ...VIRTUALIZATION_PLATFORMS.map(p => ({ ...p, layerType: 'Virtualização / Cluster' })),
      ...AI_OS_PLATFORMS.map(p => ({ ...p, layerType: 'OS Workstation IA' })),
      ...DISTRO_PLATFORMS.map(p => ({ ...p, layerType: 'Sistema Operacional' })),
    ];
    const seenInfra = new Set<string>();
    const infraPool = rawInfraPool.filter(item => {
      if (seenInfra.has(item.id)) return false;
      seenInfra.add(item.id);
      return true;
    });

    const scoredInfra = infraPool.map(inf => {
      let score = 40;
      const reasons: string[] = [];

      if (answers.hostingModel === 'homelab-easy' && inf.layerType === 'App Host Integrado') {
        score += 32;
        reasons.push('App Store integrada para subir serviços em minutos');
      }
      if (answers.hostingModel === 'vps-paas' && inf.layerType === 'PaaS / Gerenciador') {
        score += 32;
        reasons.push('Deploy estilo PaaS com SSL automático e zero lock-in');
      }
      if (answers.hostingModel === 'cluster-virt' && (inf.layerType === 'Virtualização / Cluster' || inf.layerType === 'Sistema Operacional')) {
        score += 30;
        reasons.push('Isolamento por VM/Container, snapshots e alta disponibilidade');
      }
      if (answers.hostingModel === 'ai-workstation' && (inf.layerType === 'OS Workstation IA' || inf.id === 'proxmox-ve' || inf.id === 'ubuntu-server')) {
        score += 34;
        reasons.push('Otimizado para passthrough GPU, drivers CUDA/ROCm e IA');
      }

      if (answers.gpuProfile === 'low-cpu' && (inf.applicabilityMetrics?.edgeComputing || 0) >= 85) {
        score += 14;
        reasons.push('Excelente eficiência em ARM/VPS de poucos recursos');
      }
      if (answers.teamProfile === 'senior-systems' && (inf.applicabilityMetrics?.enterpriseReady || 0) >= 90) {
        score += 12;
      }

      const match = textMatchScore(`${inf.name} ${inf.focus} ${(inf.subcategories || []).join(' ')}`, keywords);
      if (match.hits > 0) {
        score += Math.min(24, match.hits * 8);
        reasons.push(`Match com briefing: ${match.matched.slice(0, 2).join(', ')}`);
      }

      return { item: inf, score: Math.min(100, score), reasons: reasons.slice(0, 2) };
    }).sort((a, b) => b.score - a.score);

    // 3. Score White Labels & No-Code Accelerators
    const rawAcceleratorPool: {
      id: string;
      name: string;
      focus: string;
      subcategories?: string[];
      accType: string;
    }[] = [
      ...WHITE_LABEL_PLATFORMS.map(p => ({
        id: p.id,
        name: p.name,
        focus: p.focus,
        subcategories: p.subcategories,
        accType: 'White Label'
      })),
      ...NO_CODE_PLATFORMS.map(p => ({
        id: p.id,
        name: p.name,
        focus: p.description,
        subcategories: [p.category, p.applicabilities],
        accType: 'No-Code / Workflow'
      })),
      ...OSINT_PLATFORMS.map(p => ({
        id: p.id,
        name: p.name,
        focus: p.focus,
        subcategories: p.subcategories,
        accType: 'OSINT / Segurança'
      })),
    ];
    const seenAcc = new Set<string>();
    const acceleratorPool = rawAcceleratorPool.filter(item => {
      if (seenAcc.has(item.id)) return false;
      seenAcc.add(item.id);
      return true;
    });

    const scoredAccelerators = acceleratorPool.map(acc => {
      let score = 35;
      const reasons: string[] = [];

      if (answers.teamProfile === 'solo-fast') {
        score += 20;
        reasons.push('Economiza meses de código mantendo marca própria');
      }
      if (hasAI && (acc.accType === 'No-Code / Workflow' || /bot|chat|agent|ai|rag|n8n|dify|flowise|typebot/i.test(`${acc.name} ${acc.focus}`))) {
        score += 22;
        reasons.push('Pronto para conectar LLMs, RAG e automações');
      }
      if (answers.workloadFocus === 'enterprise' && /erp|crm|cms|directus|odoo|erpnext|keycloak|twenty/i.test(`${acc.name} ${acc.focus}`)) {
        score += 22;
        reasons.push('Base corporativa madura pronta para re-branding');
      }

      const match = textMatchScore(`${acc.name} ${acc.focus} ${(acc.subcategories || []).join(' ')}`, keywords);
      if (match.hits > 0) {
        score += Math.min(35, match.hits * 12);
        reasons.push(`Atende diretamente: ${match.matched.slice(0, 3).join(', ')}`);
      }

      return { item: acc, score: Math.min(100, score), reasons: reasons.slice(0, 2) };
    }).sort((a, b) => b.score - a.score);

    // 4. Score AI Engine + Agents + Models (if AI enabled)
    const scoredEngines = LLM_PLATFORMS.map(eng => {
      let score = 45;
      const reasons: string[] = [];

      if (answers.gpuProfile === 'low-cpu' && /llama|ollama|jan|ramalama/i.test(eng.name)) {
        score += 30;
        reasons.push('Suporta quantização GGUF e execução híbrida CPU+RAM');
      } else if (answers.gpuProfile === 'mid-cpu-8vram' && /ollama|llama|exllama|kobold/i.test(eng.name)) {
        score += 28;
        reasons.push('Equilíbrio ideal entre facilidade e velocidade em GPU única');
      } else if ((answers.gpuProfile === 'high-24vram' || answers.gpuProfile === 'cluster-gpu') && /vllm|sglang|exllama|ktransformers|aphrodite/i.test(eng.name)) {
        score += 32;
        reasons.push('Máximo throughput com PagedAttention / Tensor Parallelism');
      }

      if (answers.aiRequirement === 'uncensored' && /kobold|llama|ollama|exllama/i.test(eng.name)) {
        score += 18;
        reasons.push('Compatível com GGUFs/EXL2 sem censura ou abliterados');
      }

      const match = textMatchScore(`${eng.name} ${eng.focus}`, keywords);
      if (match.hits > 0) score += Math.min(25, match.hits * 10);

      return { item: eng, score: Math.min(100, score), reasons: reasons.slice(0, 2) };
    }).sort((a, b) => b.score - a.score);

    const scoredAgents = AGENT_PLATFORMS.map(ag => {
      let score = 45;
      const reasons: string[] = [];

      if (answers.workloadFocus === 'ai-rag' && /open-webui|librechat|anythingllm|haystack/i.test(ag.id)) {
        score += 30;
        reasons.push('Interface agêntica pronta com RAG documental e MCP');
      }
      if (answers.workloadFocus === 'ai-agents' && /langgraph|crewai|pydantic-ai|deerflow|mcp|mastra|n8n/i.test(ag.id)) {
        score += 30;
        reasons.push('Orquestração robusta de grafos, times e ferramentas MCP');
      }
      if (answers.teamProfile === 'solo-fast' && /open-webui|librechat|anythingllm|langflow|n8n/i.test(ag.id)) {
        score += 18;
        reasons.push('Operação visual sem precisar codificar UI do zero');
      }

      const match = textMatchScore(`${ag.name} ${ag.focus} ${(ag.subcategories || []).join(' ')}`, keywords);
      if (match.hits > 0) {
        score += Math.min(30, match.hits * 10);
        reasons.push(`Match direto: ${match.matched.slice(0, 2).join(', ')}`);
      }

      return { item: ag, score: Math.min(100, score), reasons: reasons.slice(0, 2) };
    }).sort((a, b) => b.score - a.score);

    const maxVramBudget =
      answers.gpuProfile === 'low-cpu' ? 4 :
      answers.gpuProfile === 'mid-cpu-8vram' ? 12 :
      answers.gpuProfile === 'high-24vram' ? 24 : 80;

    const recommendedUncensored = answers.aiRequirement === 'uncensored'
      ? UNCENSORED_MODELS.filter(m => m.minVramGb <= maxVramBudget).slice(0, 3)
      : [];

    const recommendedModels = LLM_MODELS_LIST.slice(0, 3);

    return {
      hasAI,
      topStacks: scoredStacks.slice(0, 3),
      topInfra: scoredInfra.slice(0, 3),
      topAccelerators: scoredAccelerators.slice(0, 3),
      topEngines: hasAI ? scoredEngines.slice(0, 2) : [],
      topAgents: hasAI ? scoredAgents.slice(0, 3) : [],
      recommendedUncensored,
      recommendedModels,
      maxVramBudget
    };
  }, [answers, briefing, showResult]);

  const blueprintSummaryText = useMemo(() => {
    if (!blueprint) return '';
    const stack = blueprint.topStacks[0]?.item;
    const infra = blueprint.topInfra[0]?.item;
    const acc = blueprint.topAccelerators[0]?.item;
    const engine = blueprint.topEngines[0]?.item;
    const agent = blueprint.topAgents[0]?.item;
    return [
      `BRIEFING DO PROJETO: ${briefing || 'Não informado'}`,
      `PERFIL: Workload=${answers.workloadFocus}, IA=${answers.aiRequirement}, Host=${answers.hostingModel}, Hardware=${answers.gpuProfile}, Equipe=${answers.teamProfile}`,
      `INFRAESTRUTURA RECOMENDADA: ${infra?.name} (${infra?.focus})`,
      `STACK PRINCIPAL: ${stack?.name} — Tecnologias: ${stack?.technologies}`,
      `ACELERADOR WHITE-LABEL / NO-CODE: ${acc?.name} (${acc?.focus})`,
      blueprint.hasAI && engine ? `MOTOR IA: ${engine.name} (${engine.focus})` : '',
      blueprint.hasAI && agent ? `AGENTE / UI IA: ${agent.name} (${agent.focus})` : '',
      blueprint.recommendedUncensored.length > 0
        ? `MODELOS SEM RECUSA SUGERIDOS (<= ${blueprint.maxVramBudget}GB VRAM): ${blueprint.recommendedUncensored.map(m => m.name).join(', ')}`
        : ''
    ].filter(Boolean).join('\n');
  }, [blueprint, answers, briefing]);

  const handleExportBlueprint = () => {
    if (!blueprint) return;
    const md = `# 🧠 Blueprint Arquitetural — Chimera Architecture Brain\n\nGerado em ${new Date().toLocaleString('pt-BR')}\n\n## Resumo das Camadas\n\n\`\`\`\n${blueprintSummaryText}\n\`\`\`\n\n## Top 3 Pilhas Tecnológicas\n${blueprint.topStacks.map((s, i) => `${i + 1}. **${s.item.name}** (${s.score}% match) — \`${s.item.technologies}\``).join('\n')}\n\n## Infraestrutura & OS\n${blueprint.topInfra.map((x, i) => `${i + 1}. **${x.item.name}** (${x.item.layerType}) — ${x.item.focus}`).join('\n')}\n\n## Aceleradores White-Label / No-Code\n${blueprint.topAccelerators.map((x, i) => `${i + 1}. **${x.item.name}** (${x.item.accType}) — ${x.item.focus}`).join('\n')}\n`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chimera-architecture-blueprint.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTestLlmConnection = async () => {
    setLlmStatus('testing');
    setLlmStatusMsg('Verificando endpoint...');
    try {
      const modelsUrl = llmEndpoint.replace(/\/chat\/completions\/?$/, '/models');
      const headers: Record<string, string> = {};
      if (llmToken.trim()) headers['Authorization'] = `Bearer ${llmToken.trim()}`;
      const res = await fetch(modelsUrl, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => ({}));
      const firstModel = data?.data?.[0]?.id || data?.models?.[0]?.name;
      if (firstModel && (llmModel === 'local-model' || llmModel === 'loaded-model' || !llmModel.trim())) {
        setLlmModel(firstModel);
      }
      setLlmStatus('connected');
      setLlmStatusMsg(firstModel ? `Conectado! Modelo ativo: ${firstModel}` : 'Endpoint acessível e pronto.');
    } catch (err: any) {
      setLlmStatus('error');
      setLlmStatusMsg(`Falha ao conectar (${err?.message || 'CORS/Offline'}). Verifique se o servidor local está rodando com CORS liberado.`);
    }
  };

  const sendToLlm = async (userPrompt: string) => {
    if (!userPrompt.trim() || llmLoading) return;
    const nextHistory = [...llmMessages, { role: 'user' as const, content: userPrompt }];
    setLlmMessages(nextHistory);
    setLlmPrompt('');
    setLlmLoading(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (llmToken.trim()) headers['Authorization'] = `Bearer ${llmToken.trim()}`;

      const systemPrompt = `Você é um Arquiteto de Software Sênior especializado em infraestrutura self-hosted, engenharia web e IA local.
Abaixo está o Blueprint determinístico sintetizado pelo Cérebro do aplicativo com base no catálogo completo (${totalCatalogSize} itens):

${blueprintSummaryText}

Responda em português do Brasil de forma objetiva, técnica e prática, apontando gargalos, topologia Docker/redes, quantização ou ajustes recomendados.`;

      const res = await fetch(llmEndpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: llmModel || 'local-model',
          temperature: 0.3,
          messages: [
            { role: 'system', content: systemPrompt },
            ...nextHistory
          ]
        })
      });

      if (!res.ok) {
        const errTxt = await res.text();
        throw new Error(`HTTP ${res.status}: ${errTxt.slice(0, 160)}`);
      }
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || data?.message?.content || 'Sem resposta textual do servidor.';
      setLlmMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      setLlmStatus('connected');
    } catch (err: any) {
      setLlmMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `Erro ao consultar o provedor LLM (${err?.message || 'falha de rede/CORS'}). Dica: no llama.cpp / Ollama / LM Studio, garanta que o servidor está ativo na URL configurada e aceitando requisições do navegador (CORS).`
        }
      ]);
      setLlmStatus('error');
    } finally {
      setLlmLoading(false);
    }
  };

  return (
    <div className="w-full space-y-10">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-emerald-500/10 via-zinc-950 to-purple-500/10 border border-zinc-800 p-6 md:p-8 rounded-3xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
              <ChimeraEmblem className="w-4 h-4 text-emerald-400" /> Cérebro Arquitetural Cruzado ({totalCatalogSize} Itens Indexados)
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-100">
              Advisor Inteligente & Orquestrador Quimera
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
              Motor de decisão autônomo que cruza todas as bases do hub (Sistemas OS, Virtualização, PaaS, White-Labels, Pilhas Dev & IA, Motores LLM, Modelos e Agentes) — funciona 100% sem LLM externo e aceita conexão opcional com seu servidor local (<code className="text-emerald-400">llama.cpp</code>, Ollama, LM Studio ou vLLM).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center bg-black/60 border border-zinc-800 p-1 rounded-2xl">
              <button
                onClick={() => setAdvisorMode('agent-chat')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                  advisorMode === 'agent-chat'
                    ? 'bg-emerald-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" /> Chat Agêntico & Quimera
              </button>
              <button
                onClick={() => setAdvisorMode('blueprint')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                  advisorMode === 'blueprint'
                    ? 'bg-emerald-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Brain className="w-3.5 h-3.5" /> Seletor & Blueprint
              </button>
            </div>

            <button
              onClick={() => setShowLlmPanel(v => !v)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all flex items-center gap-2 ${
                llmStatus === 'connected'
                  ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                  : showLlmPanel
                    ? 'bg-zinc-800 border-zinc-700 text-zinc-100'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-purple-500/40'
              }`}
            >
              <Plug className="w-4 h-4 text-purple-400" />
              {llmStatus === 'connected' ? `LLM Conectado (${llmModel})` : 'Conectar LLM Local'}
            </button>
          </div>
        </div>

        {/* Optional Local/Custom LLM Config Drawer */}
        <AnimatePresence>
          {showLlmPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-zinc-800/80 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(PROVIDER_PRESETS) as LlmProviderPreset[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => handlePresetChange(key)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                        providerPreset === key
                          ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {PROVIDER_PRESETS[key].label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1 block">Endpoint (/v1/chat/completions)</label>
                    <input
                      type="text"
                      value={llmEndpoint}
                      onChange={(e) => setLlmEndpoint(e.target.value)}
                      className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1 block">Modelo</label>
                    <input
                      type="text"
                      value={llmModel}
                      onChange={(e) => setLlmModel(e.target.value)}
                      placeholder="ex: qwen2.5:14b"
                      className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1 block">Bearer (Opcional)</label>
                    <input
                      type="password"
                      value={llmToken}
                      onChange={(e) => setLlmToken(e.target.value)}
                      placeholder="Opcional"
                      className="w-full bg-black border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                  <div className="md:col-span-2 flex items-end">
                    <button
                      onClick={handleTestLlmConnection}
                      disabled={llmStatus === 'testing'}
                      className="w-full py-2.5 px-3 bg-purple-500 hover:bg-purple-400 text-zinc-950 font-black text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      {llmStatus === 'testing' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plug className="w-3.5 h-3.5" />}
                      Testar
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                  <span className="text-zinc-500 font-mono">{PROVIDER_PRESETS[providerPreset].hint}</span>
                  {llmStatusMsg && (
                    <span className={`font-bold flex items-center gap-1.5 ${
                      llmStatus === 'connected' ? 'text-emerald-400' : llmStatus === 'error' ? 'text-amber-400' : 'text-zinc-400'
                    }`}>
                      {llmStatus === 'error' && <AlertCircle className="w-3.5 h-3.5" />}
                      {llmStatusMsg}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Free-text Briefing Input */}
        {advisorMode === 'blueprint' && (
          <div className="bg-black/50 border border-zinc-800 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-500" />
                Descreva seu projeto (Opcional — o cérebro usa palavras-chave para cruzar White-Labels, Agentes e Stacks)
              </label>
              {!showResult && (
                <button
                  onClick={handleQuickAnalyze}
                  className="text-[10px] font-black uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
                >
                  Gerar Blueprint Imediato →
                </button>
              )}
            </div>
            <input
              type="text"
              value={briefing}
              onChange={(e) => setBriefing(e.target.value)}
              placeholder="Ex: Preciso de um CRM + atendimento WhatsApp com RAG privado em PDFs, MCP e deploy Docker em GPU 24GB..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50"
            />
          </div>
        )}
      </div>

      {advisorMode === 'agent-chat' ? (
        <AdvisorAgentChat
          blueprintSummaryText={blueprintSummaryText || undefined}
          totalCatalogSize={totalCatalogSize}
          llmEndpoint={llmEndpoint}
          llmModel={llmModel}
          llmToken={llmToken}
          onOpenLlmConfig={() => setShowLlmPanel(true)}
        />
      ) : (
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Step Indicators */}
            <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  Passo {currentStep + 1} de {QUESTIONS.length}
                </span>
                {currentStep > 0 && (
                  <button
                    onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                    className="text-[11px] font-bold text-zinc-400 hover:text-zinc-100 underline"
                  >
                    Voltar
                  </button>
                )}
              </div>
              <div className="flex gap-1.5">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentStep ? 'w-8 bg-emerald-500' : i < currentStep ? 'w-3 bg-emerald-500/40' : 'w-3 bg-zinc-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Current Question */}
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-2xl font-bold tracking-tight text-zinc-100">{QUESTIONS[currentStep].title}</h3>
                <p className="text-zinc-400 text-sm">{QUESTIONS[currentStep].description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {QUESTIONS[currentStep].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleOptionSelect(QUESTIONS[currentStep].id, opt.value)}
                    className="flex flex-col text-left p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900/80 transition-all group space-y-4 relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                        {opt.badge}
                      </span>
                      <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    </div>

                    <div className="space-y-1 relative">
                      <div className="font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors text-base leading-tight">
                        {opt.label}
                      </div>
                      <p className="text-zinc-500 text-xs leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : blueprint && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-10"
          >
            {/* Header Result */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold flex items-center gap-2 text-zinc-100">
                  <Award className="w-6 h-6 text-emerald-500" /> Blueprint Arquitetural Sintetizado
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Cruzamento determinístico em {totalCatalogSize} itens do catálogo Chimera Host Hub.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleExportBlueprint}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-xl text-xs font-black transition-all"
                >
                  <Download className="w-4 h-4" /> Exportar Blueprint (.md)
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-zinc-300 hover:text-zinc-100 text-xs font-bold transition-all"
                >
                  <RefreshCw className="w-4 h-4" /> Refazer Análise
                </button>
              </div>
            </div>

            {/* Top 3 Dev/AI Stacks */}
            <div className="space-y-4">
              <div className="text-xs font-black uppercase tracking-widest text-emerald-500 flex items-center gap-2">
                <Layers className="w-4 h-4" /> 1. Top 3 Pilhas Tecnológicas ({blueprint.hasAI ? 'Engenharia & IA' : 'Desenvolvimento'})
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {blueprint.topStacks.map((rec, idx) => {
                  const isWinner = idx === 0;
                  return (
                    <div
                      key={rec.item.id}
                      className={`relative p-6 rounded-2xl bg-zinc-900 border transition-all overflow-hidden flex flex-col justify-between ${
                        isWinner ? 'border-emerald-500/50 shadow-emerald-950/20 shadow-2xl' : 'border-zinc-800'
                      }`}
                    >
                      {isWinner && (
                        <div className="absolute top-0 right-0 bg-emerald-500 text-zinc-950 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[3]" /> Match Principal
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-md">
                              {rec.item.category}
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-purple-400">
                              {rec.item.stackDomain === 'ai' ? 'Stack IA' : 'Stack Dev'}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-zinc-100 leading-tight">{rec.item.name}</h4>
                          <div className="text-[11px] font-black text-emerald-500">Compatibilidade: {rec.score}%</div>
                        </div>

                        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500" style={{ width: `${rec.score}%` }} />
                        </div>

                        <p className="text-zinc-300 text-xs leading-relaxed font-mono bg-black/40 p-2.5 rounded-xl border border-zinc-800/80">
                          {rec.item.technologies}
                        </p>

                        <ul className="space-y-1.5">
                          {rec.reasons.map((reason, rIdx) => (
                            <li key={rIdx} className="text-zinc-400 text-xs flex gap-2 items-start">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 mt-4 border-t border-zinc-800 text-[11px] text-zinc-500 italic">
                        "{rec.item.examples}"
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cross-Catalog Layer Grid: Infra + White-Label/No-Code */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Layer 2: Infra / OS / Virt */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <div className="text-xs font-black uppercase tracking-widest text-blue-400 flex items-center gap-2">
                  <Server className="w-4 h-4" /> 2. Host, SO & Virtualização Recomendados
                </div>
                <div className="space-y-3">
                  {blueprint.topInfra.map((inf) => (
                    <div key={inf.item.id} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-zinc-100">{inf.item.name}</span>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {inf.item.layerType}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2">{inf.item.focus}</p>
                      <div className="text-[10px] text-zinc-500 font-mono">
                        Min: {inf.item.hardwareMin} • Rec: {inf.item.hardwareRec}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Layer 3: White-Labels & No-Code Accelerators */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <div className="text-xs font-black uppercase tracking-widest text-amber-400 flex items-center gap-2">
                  <Tag className="w-4 h-4" /> 3. Aceleradores White-Label & No-Code
                </div>
                <div className="space-y-3">
                  {blueprint.topAccelerators.map((acc) => (
                    <div key={acc.item.id} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-zinc-100">{acc.item.name}</span>
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {acc.item.accType}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2">{acc.item.focus}</p>
                      {acc.reasons.length > 0 && (
                        <div className="text-[11px] text-emerald-400">{acc.reasons[0]}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Layer 4: AI Ecosystem (Engines + Agents + Models) */}
            {blueprint.hasAI && (
              <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs font-black uppercase tracking-widest text-purple-400 flex items-center gap-2">
                    <Bot className="w-4 h-4" /> 4. Ecossistema de IA: Motores, Agentes & Modelos ({blueprint.maxVramBudget}GB VRAM Budget)
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Engines */}
                  <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-3">
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Motores LLM Recomendados</div>
                    {blueprint.topEngines.map(e => (
                      <div key={e.item.id} className="space-y-1 border-b border-zinc-900 pb-2 last:border-0 last:pb-0">
                        <div className="font-bold text-sm text-zinc-100">{e.item.name}</div>
                        <p className="text-xs text-zinc-400 line-clamp-2">{e.item.focus}</p>
                      </div>
                    ))}
                  </div>

                  {/* Agents */}
                  <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-3">
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Agentes & Interfaces Agênticas</div>
                    {blueprint.topAgents.map(a => (
                      <div key={a.item.id} className="space-y-1 border-b border-zinc-900 pb-2 last:border-0 last:pb-0">
                        <div className="font-bold text-sm text-zinc-100">{a.item.name}</div>
                        <p className="text-xs text-zinc-400 line-clamp-2">{a.item.focus}</p>
                      </div>
                    ))}
                  </div>

                  {/* Models */}
                  <div className="bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 space-y-3">
                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                      {blueprint.recommendedUncensored.length > 0 ? 'Modelos Sem Recusa Compatíveis' : 'Modelos Base de Referência'}
                    </div>
                    {blueprint.recommendedUncensored.length > 0 ? (
                      blueprint.recommendedUncensored.map(m => (
                        <div key={m.id} className="space-y-0.5 border-b border-zinc-900 pb-2 last:border-0 last:pb-0">
                          <div className="font-bold text-sm text-purple-300">{m.name}</div>
                          <div className="text-[11px] text-zinc-400">{m.parameters} • VRAM Q4: {m.vramQ4}</div>
                        </div>
                      ))
                    ) : (
                      blueprint.recommendedModels.map(m => (
                        <div key={m.id} className="space-y-0.5 border-b border-zinc-900 pb-2 last:border-0 last:pb-0">
                          <div className="font-bold text-sm text-zinc-100">{m.name}</div>
                          <div className="text-[11px] text-zinc-400">{m.creator} • {m.size} • {m.focus}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Dynamic Flowchart */}
            {blueprint.topStacks.length > 0 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold flex items-center gap-2 text-zinc-100">
                    <Layers className="w-5 h-5 text-emerald-500" /> Topologia Cruzada de Execução
                  </h4>
                  <p className="text-zinc-500 text-xs">
                    Fluxo ponta-a-ponta combinando seu Host, Gateway, Stack Principal e Camada de Dados/IA.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-1.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5" /> 1. Host & Proxy
                    </div>
                    <div className="font-bold text-zinc-100 text-sm">{blueprint.topInfra[0]?.item.name}</div>
                    <div className="text-[11px] text-zinc-500">Traefik / Caddy TLS + Zero-Trust Tailscale</div>
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-1.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> 2. Aplicação Core
                    </div>
                    <div className="font-bold text-zinc-100 text-sm">{blueprint.topStacks[0].item.name}</div>
                    <div className="text-[11px] text-zinc-500 truncate">{blueprint.topStacks[0].item.technologies}</div>
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-1.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" /> 3. Acelerador / Agente
                    </div>
                    <div className="font-bold text-zinc-100 text-sm">
                      {blueprint.hasAI ? blueprint.topAgents[0]?.item.name : blueprint.topAccelerators[0]?.item.name}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {blueprint.hasAI ? 'Orquestração MCP / UI Agêntica' : blueprint.topAccelerators[0]?.item.accType}
                    </div>
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-1.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-purple-400 flex items-center gap-1.5">
                      <HardDrive className="w-3.5 h-3.5" /> 4. Dados & Inferência
                    </div>
                    <div className="font-bold text-zinc-100 text-sm">
                      {blueprint.hasAI ? `${blueprint.topEngines[0]?.item.name} + Vector DB` : 'PostgreSQL + S3/MinIO + Backup 3-2-1'}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {blueprint.hasAI ? 'PgVector / Qdrant + Tracing Langfuse' : 'Snapshots automatizados + Healthchecks'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Optional Local/Custom LLM Co-Pilot Chat */}
            <div className="bg-zinc-950 border border-purple-500/30 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-purple-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Refinamento Opcional com LLM Local (llama.cpp / Ollama / vLLM)
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    Envie este Blueprint diretamente para seu LLM local conectado ({llmEndpoint}) para gerar docker-compose, revisar trade-offs ou tirar dúvidas.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowLlmPanel(true)}
                    className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[11px] font-bold text-zinc-300"
                  >
                    Configurar Endpoint
                  </button>
                  <button
                    onClick={() => sendToLlm('Audite o Blueprint sintetizado acima, sugira o docker-compose.yml base e aponte os 3 maiores riscos arquiteturais para evitar.')}
                    disabled={llmLoading}
                    className="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-zinc-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all"
                  >
                    {llmLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
                    Auditar Blueprint com LLM
                  </button>
                </div>
              </div>

              {llmMessages.length > 0 && (
                <div className="space-y-3 max-h-[380px] overflow-y-auto bg-black/50 border border-zinc-900 rounded-xl p-4">
                  {llmMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-zinc-900 text-zinc-200 border border-zinc-800 ml-8'
                          : 'bg-purple-500/10 text-zinc-200 border border-purple-500/20 mr-8'
                      }`}
                    >
                      <div className="text-[9px] font-black uppercase tracking-widest mb-1 text-zinc-500">
                        {msg.role === 'user' ? 'Você' : `LLM (${llmModel})`}
                      </div>
                      {msg.content}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={llmPrompt}
                  onChange={(e) => setLlmPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendToLlm(llmPrompt)}
                  placeholder="Pergunte ao seu LLM sobre este blueprint (ex: Como dimensionar Redis + Qdrant para 500k docs?)..."
                  className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-purple-500/50"
                />
                <button
                  onClick={() => sendToLlm(llmPrompt)}
                  disabled={llmLoading || !llmPrompt.trim()}
                  className="px-4 py-3 bg-zinc-900 hover:bg-purple-500 hover:text-zinc-950 border border-zinc-800 text-zinc-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" /> Enviar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      )}
    </div>
  );
};
