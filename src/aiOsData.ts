import { Platform } from './types';
import { AI_DISTRO_PLATFORMS } from './distroDataAI';
import { attachDistroMedia } from './distroMedia';

export type AiOsSubCategory = 'workstation' | 'infra' | 'agentic';

export interface AiOsMeta {
  category: AiOsSubCategory;
  driverStack: string;
  flashAttention: string;
  sageAttention: string;
  agentReadiness: string;
}

const ALIBABA_CLOUD_LINUX_AGENTIC: Platform = {
  id: 'alibaba-cloud-linux-agentic',
  position: 21,
  name: 'Alibaba Cloud Linux 4 Agentic Edition',
  focus: 'Sistema operacional cloud-nativo orientado a agentes (agent-first) com Copilot Shell (cosh), segurança AgentSecCore, observabilidade eBPF AgentSight e compressão Token-Less.',
  advantages: [
    { tag: 'AgentSecCore', explanation: 'Camada nativa de segurança para agentes com Prompt Scanner, Code Scanner e registro de skills assinado com Ed25519.' },
    { tag: 'AgentSight (eBPF)', explanation: 'Observabilidade em nível de kernel para monitorar execução e tráfego de agentes como OpenClaw, Claude Code e Codex.' },
    { tag: 'cosh & Token-Less', explanation: 'Shell assistida por IA (cosh), CLI anolisa e compressão Token-Less para reduzir consumo de tokens em automação.' },
  ],
  examples: 'Execução governada de agentes autônomos em nuvem, Observabilidade eBPF de agentes de código, Sandboxes seguras ECS',
  detailedExamples: [
    { title: 'Ambiente Agentic Auditável', description: 'Execute agentes CLI com varredura preventiva de prompts/código e trilha de auditoria em nível de kernel via AgentSight.' },
  ],
  hardwareMin: '2 GB RAM / x86_64 ECS / 20 GB Disco',
  hardwareRec: '8–32 GB RAM / 4+ núcleos / SSD NVMe',
  difficulty: 'Médio',
  targetAudience: 'Engenheiros de Plataforma, Equipes DevSecOps e Operadores de Agentes',
  subcategories: ['IA/LLM', 'Agentes', 'Segurança', 'Enterprise', 'Cloud-Native'],
  repoUrl: 'https://help.aliyun.com/',
  downloadUrl: 'https://www.alibabacloud.com/',
  implementationGuide: 'Disponibilizado como imagem oficial Alibaba Cloud ECS (Alibaba Cloud Linux 4 LTS 64-bit Agentic Edition, x86_64, mínimo 2 GB RAM).',
  applicabilityMetrics: { enterpriseReady: 92, researchFocus: 74, personalUse: 30, edgeComputing: 35 },
  metrics: { tokensPerSec: 'API / Endpoint', vramUsage: 'Conforme Provider', latency: 'Baixa (Cloud)', efficiency: 'Alta (Token-Less)' },
  deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
  commands: [
    { title: 'Iniciar Copilot Shell', command: 'cosh', description: 'Abre a shell assistida orientada a agentes integrada ao sistema.' },
    { title: 'Utilitário anolisa', command: 'anolisa --help', description: 'CLI oficial para fluxos agênticos e diagnóstico no Alibaba Cloud Linux.' },
  ],
  installationSteps: [
    { title: 'Selecionar imagem ECS', description: 'No console Alibaba Cloud ECS, escolha "Alibaba Cloud Linux 4 LTS 64-bit Agentic Edition" (x86_64).' },
    { title: 'Provisionar instância', description: 'Aloque ao menos 2 GB de RAM e configure chaves SSH / grupos de segurança.' },
    { title: 'Ativar cosh e AgentSecCore', description: 'Configure seu provedor LLM e valide as políticas de segurança e auditoria AgentSight.' },
  ],
};

export const AI_OS_META: Record<string, AiOsMeta> = {
  // Workstations IA (12)
  cachyos: {
    category: 'workstation',
    driverStack: 'NVIDIA proprietário / CUDA 12.x+ · AMD ROCm 6.x+ / Strix Halo (kernel linux-cachyos)',
    flashAttention: 'Suportado via PyTorch 2.x + CUDA 12+/13+ (NVIDIA SM80+) ou ROCm 6+ (CK/Triton)',
    sageAttention: 'Somente com GPU NVIDIA SM80+ (RTX 30/40/50, A100/H100), PyTorch ≥ 2.3 e Triton ≥ 3.0. Não suportado em AMD ROCm.',
    agentReadiness: 'Excelente base para Ollama, llama.cpp e CLIs agênticas locais com overhead mínimo.',
  },
  'pop-os-nvidia': {
    category: 'workstation',
    driverStack: 'ISO oficial com driver proprietário NVIDIA pré-instalado + base CUDA / Container Toolkit',
    flashAttention: 'Suportado (NVIDIA CUDA 12+/13+, SM80+ para FA-2 e Hopper/Blackwell para FA-3)',
    sageAttention: 'Compatível em GPUs NVIDIA SM80+ (RTX 30/40/50) com PyTorch ≥ 2.3 e Triton ≥ 3.0.',
    agentReadiness: 'Pronta para Docker GPU, Ollama, vLLM, ComfyUI e agentes locais sem conflito de driver.',
  },
  'linux-ai-os': {
    category: 'workstation',
    driverStack: 'Base Ubuntu com drivers NVIDIA/AMD padrão e runtime Ollama pré-integrado',
    flashAttention: 'Possível com GPU NVIDIA SM80+ (CUDA 12+) ou AMD ROCm 6+ via venv PyTorch 2.x',
    sageAttention: 'Requer GPU NVIDIA SM80+ (RTX 30/40/50) + PyTorch ≥ 2.3 + Triton ≥ 3.0. Sem suporte AMD/CPU.',
    agentReadiness: 'Assistentes locais e Ollama prontos logo após instalação; ideal para uso pessoal offline.',
  },
  'makululinux-ai': {
    category: 'workstation',
    driverStack: 'Base Ubuntu/Debian com Electra AI Center e modelos compactos Electra-Micro',
    flashAttention: 'Apenas se equipada com GPU dedicada NVIDIA SM80+ (CUDA 12+) ou ROCm 6+',
    sageAttention: 'Requer GPU NVIDIA SM80+ + PyTorch ≥ 2.3 + Triton ≥ 3.0. Não suportado em CPU/AMD.',
    agentReadiness: 'Foco em assistentes integrados no desktop e modelos compactos de baixo consumo.',
  },
  'garuda-linux': {
    category: 'workstation',
    driverStack: 'Arch rolling (kernel Zen) + snapshots Btrfs para rollback seguro de CUDA/ROCm',
    flashAttention: 'Suportado via PyTorch 2.x em NVIDIA CUDA 12+/13+ (SM80+) ou AMD ROCm 6+',
    sageAttention: 'Somente com GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD ROCm.',
    agentReadiness: 'Ambiente seguro para testar stacks LLM, ComfyUI e pacotes AUR com rollback no boot.',
  },
  endeavouros: {
    category: 'workstation',
    driverStack: 'Arch enxuto com kernels recentes para NVIDIA CUDA e AMD ROCm / Strix Halo (gfx1151)',
    flashAttention: 'Suportado em NVIDIA CUDA 12+/13+ (SM80+) ou AMD ROCm 6+ (CK/Triton)',
    sageAttention: 'Somente com GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD/Strix Halo.',
    agentReadiness: 'Base limpa e leve preferida para rigs customizados com Ollama, llama.cpp e agentes.',
  },
  'nobara-linux': {
    category: 'workstation',
    driverStack: 'Fedora com assistente simplificado de drivers NVIDIA proprietários e codecs',
    flashAttention: 'Suportado em NVIDIA CUDA 12+/13+ (SM80+) ou AMD ROCm 6+ via PyTorch 2.x',
    sageAttention: 'Compatível com GPUs NVIDIA SM80+ (RTX 30/40/50), PyTorch ≥ 2.3 e Triton ≥ 3.0.',
    agentReadiness: 'Ótima workstation híbrida para ComfyUI, geração de mídia local e agentes GPU.',
  },
  biglinux: {
    category: 'workstation',
    driverStack: 'Base Manjaro/Arch com gerenciador gráfico amigável de drivers NVIDIA/AMD',
    flashAttention: 'Possível via PyTorch 2.x em GPUs NVIDIA SM80+ (CUDA 12+) ou AMD ROCm 6+',
    sageAttention: 'Somente em GPUs NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD/CPU.',
    agentReadiness: 'Atalhos amigáveis em PT-BR para subir Docker, assistentes e apps de IA local.',
  },
  'tuxedo-os': {
    category: 'workstation',
    driverStack: 'Ubuntu + KDE com kernel recente e gestão híbrida NVIDIA/AMD (TUXEDO Control Center)',
    flashAttention: 'Suportado em notebooks com GPU NVIDIA SM80+ (CUDA 12+) ou ROCm 6+',
    sageAttention: 'Somente em GPUs NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD/CPU.',
    agentReadiness: 'Equilibra energia e térmica em laptops para sessões contínuas de LLM e agentes.',
  },
  'deepin-uos-ai': {
    category: 'workstation',
    driverStack: 'Base Debian desktop com integração nativa UOS AI e drivers gráficos padrão',
    flashAttention: 'Opcional; exige GPU NVIDIA SM80+ (CUDA 12+) ou ROCm 6+ em ambiente Python',
    sageAttention: 'Somente em GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Sem suporte em CPU/iGPU.',
    agentReadiness: 'Assistente UOS AI integrado a busca, e-mail e produtividade diária no desktop DDE.',
  },
  'bluefin-dx': {
    category: 'workstation',
    driverStack: 'Fedora/bootc imutável (GNOME) com variante oficial NVIDIA assinada (Secure Boot)',
    flashAttention: 'Suportado em containers/Distrobox com GPU NVIDIA SM80+ (CUDA 12+) ou ROCm 6+',
    sageAttention: 'Dentro de container GPU com NVIDIA SM80+, PyTorch ≥ 2.3 e Triton ≥ 3.0.',
    agentReadiness: 'Host imutável + devcontainers/Distrobox isolam toolchains de agentes com rollback.',
  },
  'aurora-dx': {
    category: 'workstation',
    driverStack: 'Fedora/bootc imutável (KDE Plasma) com variante oficial NVIDIA OCI',
    flashAttention: 'Suportado em containers/Distrobox com GPU NVIDIA SM80+ (CUDA 12+) ou ROCm 6+',
    sageAttention: 'Dentro de container GPU com NVIDIA SM80+, PyTorch ≥ 2.3 e Triton ≥ 3.0.',
    agentReadiness: 'Produtividade KDE com isolamento nativo de SDKs e agentes via Podman/Distrobox.',
  },

  // Infraestrutura & Servidores IA (5)
  'nvidia-dgx-os': {
    category: 'infra',
    driverStack: 'Stack turnkey NVIDIA: CUDA, cuDNN, NCCL, TensorRT-LLM e NVLink (H100/H200/B200)',
    flashAttention: 'Suporte nativo e otimizado (FA-2 Ampere/Hopper e FA-3 FP8/NVFP4 Hopper/Blackwell)',
    sageAttention: 'Suporte completo (v2/v3 NVFP4 em Blackwell) via PyTorch ≥ 2.3 + Triton ≥ 3.0.',
    agentReadiness: 'Serving distribuído de alta vazão (NIM, TensorRT-LLM, vLLM) para frotas de agentes.',
  },
  'nvidia-dgx-spark-os': {
    category: 'infra',
    driverStack: 'Imagem NVIDIA Grace Blackwell (128 GB unificada) com CUDA e DGX Dashboard',
    flashAttention: 'Suportado em CUDA 12.8+/13.x com kernels otimizados para arquitetura Blackwell',
    sageAttention: 'Suporte nativo NVIDIA Blackwell (v2/v3 NVFP4) com PyTorch ≥ 2.3 e Triton ≥ 3.0.',
    agentReadiness: 'Prototipagem local de agentes e LLMs grandes com paridade direta ao datacenter DGX.',
  },
  'nvidia-jetpack-l4t': {
    category: 'infra',
    driverStack: 'Ubuntu Linux for Tegra (ARM64) com CUDA, TensorRT, cuDNN e SDK Manager',
    flashAttention: 'Parcial conforme geração Jetson/CUDA (Orin SM87 / Thor); priorize TensorRT-LLM',
    sageAttention: 'Restrito a builds CUDA compatíveis (SM80+, PyTorch ≥ 2.3, Triton ≥ 3.0); validar em Jetson ARM64.',
    agentReadiness: 'Ideal para agentes de voz/visão em borda (ROS, VLM, Whisper) de 7W a 60W+.',
  },
  'rhel-ai': {
    category: 'infra',
    driverStack: 'RHEL imutável (bootc) com imagens validadas para NVIDIA CUDA e AMD ROCm',
    flashAttention: 'Suportado em vLLM/PyTorch com aceleradores NVIDIA (SM80+/SM90+) e AMD MI200/MI300 (ROCm 6+)',
    sageAttention: 'Somente em nós com GPUs NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD ROCm.',
    agentReadiness: 'Serving vLLM corporativo, fine-tuning InstructLab/Granite e APIs OpenAI-compatíveis.',
  },
  'suse-ai': {
    category: 'infra',
    driverStack: 'SUSE Linux Micro imutável + Kubernetes com suporte a GPUs NVIDIA e AMD via operadores',
    flashAttention: 'Suportado dentro dos pods vLLM/PyTorch (NVIDIA CUDA SM80+ ou AMD ROCm 6+)',
    sageAttention: 'Somente em pods com GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Sem suporte AMD ROCm.',
    agentReadiness: 'Deployer Helm pronto para RAG privado, Open WebUI, bancos vetoriais e guardrails.',
  },

  // Sistemas Agênticos (4)
  agentux: {
    category: 'agentic',
    driverStack: 'Fedora Atomic / bootc imutável com Podman rootless e suporte a GPU passthrough',
    flashAttention: 'Depende do backend/GPU (local NVIDIA SM80+/ROCm 6+ ou API remota)',
    sageAttention: 'Somente quando operando inferência local em GPU NVIDIA SM80+ (Triton ≥ 3.0).',
    agentReadiness: 'Nativo: Claude Code, Codex, OpenCode, Antigravity CLI, Agent Cockpit e Git worktrees.',
  },
  'aios-agent-os': {
    category: 'agentic',
    driverStack: 'Kernel/runtime Python 3.10+ sobre Linux/macOS integrando SDK Cerebrum, vLLM e Ollama',
    flashAttention: 'Herdado do motor backend (vLLM/PyTorch com CUDA SM80+ ou ROCm 6+)',
    sageAttention: 'Herdado do backend apenas em NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0).',
    agentReadiness: 'Nativo: escalonador concorrente de LLMs, gestão de contexto/memória e sandboxes MCP.',
  },
  'omarchy-linux': {
    category: 'agentic',
    driverStack: 'Arch rolling + Hyprland + Neovim com pacotes atualizados de CUDA/ROCm e CLIs IA',
    flashAttention: 'Suportado em GPU NVIDIA SM80+ (CUDA 12+/13+) ou AMD ROCm 6+ para LLMs locais',
    sageAttention: 'Somente em GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não suportado em AMD/CPU.',
    agentReadiness: 'Agents Panel para monitoramento de tokens, fluxos Claude Code/Codex/OpenCode e handoff de crash-dumps.',
  },
  'alibaba-cloud-linux-agentic': {
    category: 'agentic',
    driverStack: 'Alibaba Cloud Linux 4 LTS (ECS x86_64) com kernel instrumentado e eBPF nativo',
    flashAttention: 'Aplicável em instâncias GPU NVIDIA SM80+ (CUDA 12+) caso hospede inferência própria',
    sageAttention: 'Somente em instâncias GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Não aplicável em instâncias CPU.',
    agentReadiness: 'Nativo: cosh (Copilot Shell), AgentSecCore (Ed25519/scanners), AgentSight (eBPF) e Token-Less.',
  },
};

const UPDATED_AI_DISTROS: Platform[] = AI_DISTRO_PLATFORMS.map((p) => {
  if (p.id === 'omarchy-linux') {
    return {
      ...p,
      focus: 'Distribuição opinativa Arch + Hyprland para fluxos agênticos com Agents Panel (rastreamento de tokens), integração com Claude Code/Codex/OpenCode e encaminhamento de crash-dumps para agentes.',
      advantages: [
        { tag: 'Agents Panel & Tokens', explanation: 'Painel dedicado para acompanhar consumo de tokens e sessões paralelas de Claude Code, Codex e OpenCode.' },
        { tag: 'Crash-dump para agentes', explanation: 'Fluxo ágil para entregar diagnósticos e crash-dumps diretamente a agentes de código no terminal.' },
        { tag: 'Base Arch rolling + Hyprland', explanation: 'Acesso rápido a drivers CUDA/ROCm, Ollama e atalhos tiling sem distrações.' },
      ],
    };
  }
  return p;
});

export const AI_OS_PLATFORMS: Platform[] = attachDistroMedia(
  [...UPDATED_AI_DISTROS, ALIBABA_CLOUD_LINUX_AGENTIC].map((p, index) => ({
    ...p,
    position: index + 1,
  }))
);

export function getAiOsMedia(id: string) {
  const item = AI_OS_PLATFORMS.find((p) => p.id === id);
  if (!item) return undefined;
  return {
    visualCategory: item.visualCategory ?? 'os-ai',
    brandCode: item.brandCode ?? 'IA',
    accentHex: item.accentHex ?? '#10b981',
    imageCaption: item.imageCaption ?? item.focus,
    officialVideoChannelUrl: item.officialVideoChannelUrl,
    videos: item.videos ?? [],
  };
}
