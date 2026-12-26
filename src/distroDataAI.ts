import { Platform } from './types';

export const AI_DISTRO_PLATFORMS: Platform[] = [
  {
    id: 'cachyos',
    position: 44,
    name: 'CachyOS',
    focus: 'Distribuição Arch Linux otimizada com pacotes x86-64-v3/v4, kernel linux-cachyos e escalonador BORE/EEVDF — referência para LLMs locais, Strix Halo e agentes.',
    advantages: [
      { tag: 'Binários x86-64-v3/v4', explanation: 'Pacotes compilados com AVX2/AVX-512 e -O3 entregam ganho real em inferência CPU e pré-processamento.' },
      { tag: 'Day-one CUDA / ROCm', explanation: 'Kernels 6.14–6.18+ e pacotes rolling garantem suporte imediato a RTX recentes, Radeon e AMD Strix Halo.' },
      { tag: 'Ollama & llama.cpp nativos', explanation: 'Instalação rápida de runtimes otimizados com baixo overhead de memória e sistema.' }
    ],
    examples: 'Workstation de inferência LLM local, Rigs Strix Halo / multi-GPU, Híbrido gaming + agentes de IA',
    detailedExamples: [
      { title: 'Estação LLM Ultra-Rápida', description: 'Combine kernel linux-cachyos com Ollama/llama.cpp otimizados para menor latência de prompt e token.' },
      { title: 'Setup AMD Strix Halo (128 GB)', description: 'Kernels recentes facilitam alocação TTM/GTT e ROCm para modelos grandes em memória unificada.' }
    ],
    hardwareMin: '4 GB RAM / CPU x86-64-v3 / 20 GB Disco',
    hardwareRec: '32–128 GB RAM / GPU NVIDIA ou AMD ROCm / NVMe',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de IA Local, Engenheiros de ML e Power Users',
    subcategories: ['IA/LLM', 'Performance', 'Rolling Release', 'GPU/CUDA', 'ROCm'],
    repoUrl: 'https://github.com/CachyOS',
    downloadUrl: 'https://cachyos.org/download/',
    implementationGuide: 'Escolha a ISO Desktop (KDE/GNOME/Hyprland) ou Handheld; recomenda-se ativar snapshots Btrfs para atualizações seguras.',
    applicabilityMetrics: { enterpriseReady: 62, researchFocus: 90, personalUse: 100, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Máximo (CPU/GPU)', vramUsage: 'Overhead Mínimo', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar Ollama / llama.cpp', command: 'sudo pacman -S ollama llama.cpp', description: 'Instala runtimes locais de LLM direto dos repositórios.' },
      { title: 'Instalar stack ROCm', command: 'sudo pacman -S rocm-hip-sdk rocm-opencl-sdk', description: 'Prepara aceleração AMD ROCm no CachyOS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO CachyOS', description: 'Acesse cachyos.org/download/ e escolha Desktop Edition.' },
      { title: 'Instalar com Calamares', description: 'Selecione Btrfs + snapshots e kernel linux-cachyos.' },
      { title: 'Habilitar GPU e Ollama', description: 'Configure drivers NVIDIA CUDA ou AMD ROCm e suba `systemctl enable --now ollama`.' }
    ]
  },
  {
    id: 'agentux',
    position: 45,
    name: 'AgentUX (Agentic OS)',
    focus: 'Distribuição Linux imutável (Fedora Atomic / bootc) projetada especificamente para orquestrar múltiplos agentes de IA de código com cockpit e barramento mediado.',
    advantages: [
      { tag: 'Agentes pré-integrados', explanation: 'Traz Claude Code, Codex, OpenCode e Antigravity CLI pré-conectados a um barramento comum.' },
      { tag: 'Cockpit & Aprovações', explanation: 'Caixa de entrada de aprovações, coordenação entre agentes e isolamento por Git worktrees.' },
      { tag: 'Base bootc imutável', explanation: 'Atualizações transacionais e rollback em um passo sobre Fedora Kinoite/COSMIC com Podman rootless.' }
    ],
    examples: 'Estação dedicada a múltiplos agentes de código, Engenharia assistida por IA, Labs de automação segura',
    detailedExamples: [
      { title: 'Time de Agentes em Isolamento', description: 'Execute tarefas paralelas em Git worktrees separados com gates executados via Podman rootless.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 40 GB SSD',
    hardwareRec: '16–64 GB RAM / 8+ núcleos / NVMe SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores, Engenheiros de Plataforma e Equipes Agentic',
    subcategories: ['IA/LLM', 'Agentes', 'Imutável', 'Workstation'],
    repoUrl: 'https://github.com/agentux-os/agentux',
    downloadUrl: 'https://agentuxos.org/',
    installCommand: 'sudo bootc switch ghcr.io/agentux-os/agentux:stable',
    implementationGuide: 'Instale via ISO oficial (KDE Plasma ou COSMIC) em download.agentuxos.org ou faça migração in-place em sistemas Fedora bootc.',
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 92, personalUse: 94, edgeComputing: 50 },
    metrics: { tokensPerSec: 'API / Local', vramUsage: 'Conforme Provider', latency: 'Baixa', efficiency: 'Alta (Agentes)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Migrar via bootc (KDE)', command: 'sudo bootc switch ghcr.io/agentux-os/agentux:stable', description: 'Converte um sistema Fedora Atomic/bootc existente para AgentUX.' },
      { title: 'Migrar via bootc (COSMIC)', command: 'sudo bootc switch ghcr.io/agentux-os/agentux-cosmic:stable', description: 'Alterna para a variante com desktop COSMIC.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO estável', description: 'Obtenha em download.agentuxos.org ou agentuxos.org/ (x86_64 ou aarch64).' },
      { title: 'Validar SHA256 e gravar', description: 'Verifique a soma e grave em mídia bootável com dd ou Ventoy.' },
      { title: 'Conectar provedores', description: 'Configure suas chaves ou endpoints locais (Ollama/vLLM) no cockpit.' }
    ]
  },
  {
    id: 'aios-agent-os',
    position: 46,
    name: 'AIOS (LLM Agent OS Kernel)',
    focus: 'Sistema operacional/kernel de código aberto para agentes LLM (agiresearch) que gerencia agendamento, troca de contexto, memória e acesso a ferramentas MCP.',
    advantages: [
      { tag: 'Scheduler para LLMs', explanation: 'Gerencia filas concorrentes de requisições entre vários agentes sem gargalos.' },
      { tag: 'Contexto & Memória', explanation: 'Preserva e alterna janelas de contexto e armazenamento isolado por agente.' },
      { tag: 'Sandboxes & MCP', explanation: 'Controle de acesso seguro a ferramentas externas e agentes de computer-use.' }
    ],
    examples: 'Orquestração de agentes multi-modal, Pesquisa em sistemas operacionais LLM, Runtimes de agentes locais',
    detailedExamples: [
      { title: 'Multi-Agent Kernel Local', description: 'Execute múltiplos agentes concorrentes compartilhando um servidor vLLM ou Ollama com agendamento justo.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / Python 3.10+',
    hardwareRec: '32 GB+ RAM / GPU 16–24 GB VRAM / NVMe',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores de IA, Engenheiros de Agentes e Desenvolvedores Python',
    subcategories: ['IA/LLM', 'Agentes', 'Pesquisa', 'OpenSource'],
    repoUrl: 'https://github.com/agiresearch/AIOS',
    downloadUrl: 'https://github.com/agiresearch/AIOS',
    installCommand: 'git clone https://github.com/agiresearch/AIOS.git',
    implementationGuide: 'Roda como camada de kernel/runtime de agentes sobre Linux/macOS integrando-se ao SDK Cerebrum e provedores locais ou API.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 100, personalUse: 82, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Depende do Backend', vramUsage: 'Gerenciado', latency: 'Baixa (Scheduler)', efficiency: 'Alta (Concorrência)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Clonar AIOS', command: 'git clone https://github.com/agiresearch/AIOS.git && cd AIOS', description: 'Baixa o repositório oficial do kernel AIOS.' }
    ],
    installationSteps: [
      { title: 'Clonar repositório', description: 'Acesse github.com/agiresearch/AIOS e clone o código-fonte.' },
      { title: 'Configurar ambiente', description: 'Crie ambiente virtual Python e instale dependências do README.' },
      { title: 'Integrar SDK Cerebrum', description: 'Conecte agentes a LLMs locais (Ollama/vLLM) ou APIs remotas.' }
    ]
  },
  {
    id: 'linux-ai-os',
    position: 47,
    name: 'Linux-AI OS',
    focus: 'Distribuição desktop baseada em Ubuntu projetada desde o início com Ollama e assistentes locais integrados ao ambiente, terminal e central de controle.',
    advantages: [
      { tag: 'Ollama pré-integrado', explanation: 'Executa LLMs locais logo após a instalação sem setup manual complexo.' },
      { tag: 'Assistentes no desktop', explanation: 'Utilitários de IA integrados para ajuda de sistema, automação e privacidade local.' },
      { tag: 'Base Ubuntu familiar', explanation: 'Fácil transição para iniciantes com ampla compatibilidade de software.' }
    ],
    examples: 'Desktop pessoal com IA 100% offline, Assistente local privado, Homelab desktop',
    detailedExamples: [
      { title: 'PC Doméstico com IA Offline', description: 'Tenha chat, resumos e comandos guiados por IA rodando localmente sem nuvem.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 30 GB Disco',
    hardwareRec: '16–32 GB RAM / GPU 8 GB+ VRAM / NVMe SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes, Entusiastas de Privacidade e Usuários Desktop',
    subcategories: ['IA/LLM', 'Agentes', 'Workstation'],
    repoUrl: 'https://linux-ai-os.com/',
    downloadUrl: 'https://linux-ai-os.com/download.php',
    implementationGuide: 'Baixe a ISO oficial em linux-ai-os.com/download.php; recomenda-se GPU dedicada para melhor velocidade do Ollama.',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 45, personalUse: 98, edgeComputing: 45 },
    metrics: { tokensPerSec: 'Conforme GPU/CPU', vramUsage: '4–16 GB (Modelos)', latency: 'Baixa (Local)', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Testar modelo local', command: 'ollama list && ollama run llama3.2', description: 'Lista e executa modelos locais já disponíveis no serviço.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Linux-AI OS', description: 'Acesse linux-ai-os.com/download.php.' },
      { title: 'Instalar e abrir assistente', description: 'Finalize o wizard inicial e baixe seu modelo Ollama preferido.' }
    ]
  },
  {
    id: 'makululinux-ai',
    position: 48,
    name: 'MakuluLinux (AI-OS / Electra)',
    focus: 'Distribuição desktop focada em IA com ambiente Rift Desktop e Electra AI Center / modelos Electra-Micro voltados a uso offline e borda.',
    advantages: [
      { tag: 'Electra AI Center', explanation: 'Interface nativa para interagir com modelos locais e ferramentas de IA no desktop.' },
      { tag: 'Modelos Edge/Micro', explanation: 'Integração com modelos compactos Electra-Micro para rodar mesmo em hardware modesto.' },
      { tag: 'Rift Desktop', explanation: 'Experiência visual moderna pré-configurada com foco em produtividade.' }
    ],
    examples: 'Desktop focado em IA pessoal, Estação offline leve, Exploração de assistentes integrados',
    detailedExamples: [
      { title: 'Desktop AI-First Pronto', description: 'Explore assistentes de sistema e fluxos locais sem instalar stacks Python manualmente.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 30 GB Disco',
    hardwareRec: '16 GB RAM / GPU dedicada / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Linux e Usuários Finais',
    subcategories: ['IA/LLM', 'Workstation', 'Geral'],
    repoUrl: 'https://sourceforge.net/projects/makululinux/',
    downloadUrl: 'https://sourceforge.net/projects/makululinux/',
    implementationGuide: 'ISOs e compilações AI-OS disponíveis no repositório oficial MakuluLinux no SourceForge.',
    applicabilityMetrics: { enterpriseReady: 25, researchFocus: 40, personalUse: 92, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Conforme Hardware', vramUsage: 'Baixo (Micro)', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo apt update && sudo apt upgrade', description: 'Mantém pacotes base atualizados.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO no SourceForge', description: 'Acesse sourceforge.net/projects/makululinux/.' },
      { title: 'Gravar e iniciar live', description: 'Teste o Electra AI Center em modo live antes de instalar.' }
    ]
  },
  {
    id: 'pop-os-nvidia',
    position: 49,
    name: 'Pop!_OS (NVIDIA Edition)',
    focus: 'Workstation Ubuntu/COSMIC da System76 com ISO dedicada NVIDIA (drivers proprietários e base CUDA prontos de fábrica) — líder em estações de IA domésticas.',
    advantages: [
      { tag: 'ISO NVIDIA pronta', explanation: 'Elimina conflitos manuais de driver para rodar Ollama, vLLM, ComfyUI e LM Studio.' },
      { tag: 'Gráficos híbridos', explanation: 'Alternância limpa entre iGPU e dGPU em notebooks de desenvolvimento ML.' },
      { tag: 'Estabilidade Ubuntu', explanation: 'Suporte impecável a Docker, NVIDIA Container Toolkit e frameworks Python.' }
    ],
    examples: 'Workstation PyTorch/CUDA, Desktop Ollama + LM Studio, Notebook de engenharia de IA',
    detailedExamples: [
      { title: 'Workstation IA Sem Dor de Cabeça', description: 'Instale a ISO NVIDIA e comece a treinar ou inferir modelos em poucos minutos.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '32 GB+ RAM / GPU NVIDIA RTX 12–24 GB+ / NVMe',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores de IA, Criadores e Estudantes',
    subcategories: ['IA/LLM', 'GPU/CUDA', 'Workstation'],
    repoUrl: 'https://github.com/pop-os',
    downloadUrl: 'https://system76.com/pop/',
    implementationGuide: 'Ao baixar em system76.com/pop/, selecione obrigatoriamente a imagem marcada como NVIDIA para placas GeForce/RTX.',
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 86, personalUse: 100, edgeComputing: 50 },
    metrics: { tokensPerSec: 'Alto (CUDA)', vramUsage: 'Nativo NVIDIA', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Checar GPU e driver', command: 'nvidia-smi', description: 'Valida driver proprietário, versão CUDA e VRAM livre.' },
      { title: 'Instalar Ollama', command: 'curl -fsSL https://ollama.com/install.sh | sh', description: 'Ativa servidor local com aceleração CUDA automática.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO NVIDIA', description: 'Acesse system76.com/pop/ e escolha a variante NVIDIA.' },
      { title: 'Instalar em NVMe', description: 'Conclua o instalador criptografado (LUKS opcional).' },
      { title: 'Adicionar Container Toolkit', description: 'Instale Docker + nvidia-container-toolkit para agentes e vLLM.' }
    ]
  },
  {
    id: 'rhel-ai',
    position: 50,
    name: 'Red Hat Enterprise Linux AI (RHEL AI)',
    focus: 'Plataforma empresarial bootável da Red Hat/IBM otimizada para treinar, alinhar (InstructLab/Granite) e servir LLMs em produção com vLLM.',
    advantages: [
      { tag: 'Stack Granite + InstructLab', explanation: 'Fluxo corporativo completo de alinhamento com dados sintéticos e fine-tuning.' },
      { tag: 'Pronto para NVIDIA & AMD', explanation: 'Imagens validadas com drivers/aceleradores CUDA e ROCm para servidores enterprise.' },
      { tag: 'Segurança e compliance', explanation: 'Base RHEL imutável (bootc) com ciclo de suporte e certificação corporativa.' }
    ],
    examples: 'Datacenters corporativos de IA, Serving vLLM certificado, Fine-tuning privado de LLMs',
    detailedExamples: [
      { title: 'Servidor Privado de IA Corporativa', description: 'Implante imagens bootáveis validadas com vLLM e modelos auditados internamente.' }
    ],
    hardwareMin: '32 GB RAM / 8 núcleos / GPU 24 GB+ VRAM / 100 GB SSD',
    hardwareRec: '128 GB+ RAM / Multi-GPU H100/MI300 / NVMe',
    difficulty: 'Difícil',
    targetAudience: 'Empresas Enterprise, Arquitetos de ML e Equipes MLOps',
    subcategories: ['IA/LLM', 'Enterprise', 'RHEL', 'Imutável', 'GPU/CUDA', 'ROCm'],
    repoUrl: 'https://github.com/instructlab/instructlab',
    downloadUrl: 'https://access.redhat.com/downloads',
    implementationGuide: 'Requer assinatura Red Hat ativa, avaliação ou conta Red Hat Developer para obter imagens bootáveis em access.redhat.com.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 78, personalUse: 25, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Altíssimo (vLLM)', vramUsage: 'Enterprise', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Inicializar InstructLab', command: 'ilab config init && ilab model serve', description: 'Configura e serve modelos locais via InstructLab.' }
    ],
    installationSteps: [
      { title: 'Acessar Red Hat Portal', description: 'Entre em access.redhat.com/downloads ou developers.redhat.com.' },
      { title: 'Baixar imagem bootável', description: 'Escolha variante para NVIDIA, AMD ROCm ou cloud/bare-metal.' },
      { title: 'Ativar assinatura e ilab', description: 'Registre o host e valide aceleradores com ilab system info.' }
    ]
  },
  {
    id: 'nvidia-dgx-os',
    position: 51,
    name: 'NVIDIA DGX OS',
    focus: 'Sistema operacional turnkey baseado em Ubuntu projetado e calibrado pela NVIDIA para servidores DGX (H100, H200, B200) com CUDA, TensorRT-LLM e NCCL.',
    advantages: [
      { tag: 'Stack NVIDIA máxima', explanation: 'Drivers, cuDNN, TensorRT-LLM, NCCL e fabric NVLink afinados para multi-GPU.' },
      { tag: 'Otimização hardware', explanation: 'Desempenho de referência para treinamento distribuído e inferência de larga escala.' },
      { tag: 'Ecossistema NGC', explanation: 'Integração perfeita com containers oficiais NVIDIA NGC.' }
    ],
    examples: 'Clusters de treinamento LLM, Infraestrutura HGX/DGX enterprise, Inferência massiva H100/B200',
    detailedExamples: [
      { title: 'Nó Multi-GPU Turnkey', description: 'Execute paralelismo de tensor nativo em 8× GPUs conectadas via NVLink/InfiniBand.' }
    ],
    hardwareMin: 'Hardware NVIDIA DGX suportado / 256 GB+ RAM',
    hardwareRec: 'DGX H100 / H200 / B200 / NVMe Enterprise',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Infraestrutura IA e Datacenters',
    subcategories: ['IA/LLM', 'Enterprise', 'GPU/CUDA', 'Performance'],
    repoUrl: 'https://docs.nvidia.com/dgx/',
    downloadUrl: 'https://docs.nvidia.com/dgx/',
    implementationGuide: 'Destinado oficialmente a sistemas NVIDIA DGX; também há guias oficiais NVIDIA BaseOS para RHEL sobre DGX.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 95, personalUse: 10, edgeComputing: 20 },
    metrics: { tokensPerSec: 'Topo de Datacenter', vramUsage: 'Multi-GPU NVLink', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Inspecionar topologia NVLink', command: 'nvidia-smi topo -m', description: 'Mostra interconexões entre GPUs, PCIe e NVSwitch.' }
    ],
    installationSteps: [
      { title: 'Consultar documentação DGX', description: 'Acesse docs.nvidia.com/dgx/ para a versão exata do seu chassi.' },
      { title: 'Gravar imagem/recovery', description: 'Implante via BMC/IPMI ou USB seguindo o manual oficial.' }
    ]
  },
  {
    id: 'nvidia-dgx-spark-os',
    position: 52,
    name: 'NVIDIA DGX Spark OS',
    focus: 'Imagem de sistema e DGX Dashboard dedicados ao supercomputador pessoal de mesa NVIDIA DGX Spark para prototipagem e inferência local.',
    advantages: [
      { tag: 'DGX Dashboard', explanation: 'Interface de gestão e atualização integrada para recursos de IA local.' },
      { tag: 'Stack CUDA pronta', explanation: 'Ambiente pré-configurado para executar LLMs e agentes sem setup manual de drivers.' },
      { tag: 'Memória unificada', explanation: 'Preparado para rodar e ajustar modelos grandes direto na mesa do desenvolvedor.' }
    ],
    examples: 'Prototipagem de modelos e agentes em mesa, Lab pessoal Grace Blackwell',
    detailedExamples: [
      { title: 'Estação de IA de Mesa', description: 'Desenvolva pipelines NIM/vLLM/Ollama localmente com paridade ao datacenter.' }
    ],
    hardwareMin: 'Hardware NVIDIA DGX Spark',
    hardwareRec: 'DGX Spark (128 GB memória unificada)',
    difficulty: 'Fácil',
    targetAudience: 'Pesquisadores, Desenvolvedores de IA e Startups',
    subcategories: ['IA/LLM', 'GPU/CUDA', 'Workstation', 'Performance'],
    repoUrl: 'https://docs.nvidia.com/dgx/dgx-spark/',
    downloadUrl: 'https://docs.nvidia.com/dgx/dgx-spark/',
    implementationGuide: 'Atualizações contínuas via DGX Dashboard; imagem de recuperação oficial disponível no portal NVIDIA Developer.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 96, personalUse: 85, edgeComputing: 75 },
    metrics: { tokensPerSec: 'Alto (Desktop AI)', vramUsage: 'Memória Unificada', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status do sistema', command: 'nvidia-smi', description: 'Verifica GPU, temperatura e uso de memória unificada.' }
    ],
    installationSteps: [
      { title: 'Baixar recovery image', description: 'Consulte docs.nvidia.com/dgx/dgx-spark/ quando precisar restaurar o sistema.' },
      { title: 'Atualizar pelo Dashboard', description: 'Mantenha kernel, drivers e ferramentas atualizados pelo DGX Dashboard.' }
    ]
  },
  {
    id: 'nvidia-jetpack-l4t',
    position: 53,
    name: 'NVIDIA JetPack OS (L4T)',
    focus: 'Sistema operacional oficial Linux for Tegra baseado em Ubuntu com CUDA, TensorRT e cuDNN para Edge AI e robótica (Jetson Orin / Thor).',
    advantages: [
      { tag: 'Edge AI completo', explanation: 'Pilha integrada de visão computacional, LLMs locais, ROS e TensorRT-LLM.' },
      { tag: 'Baixíssimo consumo', explanation: 'Inferência acelerada em placas ARM64 de 7W a 60W+.' },
      { tag: 'Base Ubuntu LTS', explanation: 'Compatível com ecossistema Debian/Ubuntu e containers GPU.' }
    ],
    examples: 'Robótica autônoma, Agentes de voz/visão em borda, Câmeras inteligentes e drones',
    detailedExamples: [
      { title: 'Agente Local em Jetson Orin', description: 'Execute VLM, Whisper e TTS em tempo real sem dependência de internet.' }
    ],
    hardwareMin: 'Jetson Orin Nano (4–8 GB) / MicroSD ou NVMe',
    hardwareRec: 'Jetson AGX Orin / Thor / NVMe SSD',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de Robótica, Edge AI e Makers Avançados',
    subcategories: ['IA/LLM', 'Edge', 'ARM', 'GPU/CUDA'],
    repoUrl: 'https://developer.nvidia.com/embedded/jetpack',
    downloadUrl: 'https://developer.nvidia.com/embedded/jetpack',
    implementationGuide: 'Disponível via imagem SD card pronta ou NVIDIA SDK Manager para flash via USB em modo recovery.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 95, personalUse: 85, edgeComputing: 100 },
    metrics: { tokensPerSec: 'Otimizado (TensorRT)', vramUsage: 'Unificada Jetson', latency: 'Ultra-baixa', efficiency: 'Excelente (W)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Monitorar Jetson', command: 'sudo tegrastats', description: 'Mostra uso de GPU, CPU, RAM e consumo térmico/energético.' }
    ],
    installationSteps: [
      { title: 'Baixar JetPack/SD image', description: 'Acesse developer.nvidia.com/embedded/jetpack.' },
      { title: 'Gravar via SDK Manager', description: 'Flashe a placa Jetson e instale CUDA/TensorRT/cuDNN.' }
    ]
  },
  {
    id: 'suse-ai',
    position: 54,
    name: 'SUSE AI (Linux Micro)',
    focus: 'Plataforma corporativa de IA baseada em Kubernetes e SUSE Linux Micro imutável para implantar LLMs privados com segurança e observabilidade.',
    advantages: [
      { tag: 'Base imutável Micro', explanation: 'Atualizações transacionais Btrfs garantindo estabilidade de nós GPU.' },
      { tag: 'SUSE AI Deployer', explanation: 'Charts Helm prontos para Ollama, Open WebUI, bancos vetoriais e guardrails.' },
      { tag: 'Governança enterprise', explanation: 'Foco em privacidade, controle de acesso e conformidade regulatória.' }
    ],
    examples: 'Clusters internos de IA corporativa, RAG privado, Infraestrutura Kubernetes + GPU',
    detailedExamples: [
      { title: 'Fábrica de IA Privada', description: 'Orquestre modelos open-weights, RAG e monitoramento centralizado em clusters SUSE.' }
    ],
    hardwareMin: '16 GB RAM / 4 núcleos / 40 GB SSD',
    hardwareRec: '64 GB+ RAM / GPUs NVIDIA/AMD / Cluster K8s',
    difficulty: 'Difícil',
    targetAudience: 'Equipes Enterprise, DevOps e Arquitetos Cloud',
    subcategories: ['IA/LLM', 'Enterprise', 'Kubernetes', 'Imutável'],
    repoUrl: 'https://github.com/SUSE/suse-ai-deployer',
    downloadUrl: 'https://documentation.suse.com/',
    implementationGuide: 'Documentação e blueprints oficiais em documentation.suse.com e repositório SUSE AI Deployer no GitHub.',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 55, personalUse: 25, edgeComputing: 70 },
    metrics: { tokensPerSec: 'Escalável (K8s)', vramUsage: 'Orquestrado', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar charts Helm', command: 'helm list -A', description: 'Exibe componentes da stack SUSE AI implantados.' }
    ],
    installationSteps: [
      { title: 'Provisionar Linux Micro', description: 'Prepare nós base com SUSE Linux Micro / K3s ou RKE2.' },
      { title: 'Implantar SUSE AI', description: 'Siga os charts em github.com/SUSE/suse-ai-deployer.' }
    ]
  },
  {
    id: 'deepin-uos-ai',
    position: 55,
    name: 'Deepin (com UOS AI)',
    focus: 'Distribuição Linux desktop refinada que integra nativamente o ecossistema UOS AI diretamente no sistema, busca, e-mail e apps.',
    advantages: [
      { tag: 'IA nativa no desktop', explanation: 'Assistente UOS AI integrado para tradução, resumo e automação cotidiana.' },
      { tag: 'Interface polida', explanation: 'Ambiente gráfico DDE moderno e acessível para quem migra do Windows/macOS.' },
      { tag: 'Base Debian estável', explanation: 'Acesso a amplo repositório de pacotes e compatibilidade desktop.' }
    ],
    examples: 'Desktop diário com IA embutida, Produtividade pessoal e escritório',
    detailedExamples: [
      { title: 'Sistema Desktop Assistido', description: 'Integre LLMs locais ou remotos direto na camada de produtividade do sistema.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 64 GB Disco',
    hardwareRec: '16 GB RAM / 4+ núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários Desktop e Iniciantes',
    subcategories: ['IA/LLM', 'Workstation', 'Geral'],
    repoUrl: 'https://github.com/linuxdeepin',
    downloadUrl: 'https://www.deepin.org/en/download/',
    implementationGuide: 'ISOs oficiais para x86_64 e ARM64 disponíveis em deepin.org/en/download/.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 40, personalUse: 92, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Local / Nuvem', vramUsage: 'Opcional', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo apt update && sudo apt full-upgrade', description: 'Atualiza pacotes base e ambiente DDE.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Deepin', description: 'Acesse deepin.org/en/download/.' },
      { title: 'Configurar UOS AI', description: 'Após instalar, escolha seu provedor de modelo local ou nuvem nas configurações.' }
    ]
  },
  {
    id: 'bluefin-dx',
    position: 56,
    name: 'Bluefin DX (Universal Blue)',
    focus: 'Workstation imutável em Fedora/bootc (GNOME) da família Universal Blue feita para devs, containers, Docker/Podman, devcontainers e stacks de IA.',
    advantages: [
      { tag: 'DX pronto para dev/IA', explanation: 'Inclui Docker, Podman, VS Code, Distrobox, Homebrew e receitas `ujust` prontas.' },
      { tag: 'Host indestrutível', explanation: 'Base imutável com atualizações em segundo plano e rollback automático.' },
      { tag: 'Imagem NVIDIA pronta', explanation: 'Variante oficial com drivers NVIDIA assinados e Secure Boot compatível.' }
    ],
    examples: 'Workstation cloud-native e IA, Desenvolvimento com agentes em devcontainers',
    detailedExamples: [
      { title: 'Sandbox Segura para Agentes', description: 'Separe o host imutável das ferramentas de IA e SDKs Python via Distrobox/Devcontainers.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 40 GB SSD',
    hardwareRec: '32 GB RAM / GPU NVIDIA ou AMD / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Cloud-Native e Engenheiros de IA',
    subcategories: ['IA/LLM', 'Imutável', 'Containers', 'Workstation'],
    repoUrl: 'https://github.com/ublue-os/bluefin',
    downloadUrl: 'https://projectbluefin.io/',
    implementationGuide: 'Ao baixar em projectbluefin.io/, escolha a variante Developer Experience (DX) e NVIDIA se aplicável.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 80, personalUse: 98, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Alto (Containers)', vramUsage: 'Passthrough GPU', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Ver receitas ujust', command: 'ujust --list', description: 'Lista atalhos integrados para dev, containers e ferramentas IA.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Bluefin DX', description: 'Acesse projectbluefin.io/ e selecione sua GPU.' },
      { title: 'Ativar dev tools', description: 'Use `ujust devmode` ou Distrobox para criar ambientes isolados.' }
    ]
  },
  {
    id: 'aurora-dx',
    position: 57,
    name: 'Aurora DX (Universal Blue)',
    focus: 'Irmão KDE Plasma do Bluefin DX baseado em Universal Blue / bootc com foco em produtividade zero-manutenção, containers e toolchains IA/dev.',
    advantages: [
      { tag: 'KDE Plasma + DX', explanation: 'Visual familiar estilo desktop com Docker, Podman, Distrobox e Homebrew.' },
      { tag: 'Zero manutenção', explanation: 'Atualizações atômicas silenciosas e fácil rollback se um driver falhar.' },
      { tag: 'Variantes NVIDIA', explanation: 'Suporte oficial a GPUs NVIDIA direto da imagem OCI.' }
    ],
    examples: 'Workstation KDE de desenvolvimento, Execução segura de agentes e containers IA',
    detailedExamples: [
      { title: 'Estação de Produtividade Imutável', description: 'Rode ferramentas de IA locais dentro de containers mantendo o sistema sempre limpo.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 40 GB SSD',
    hardwareRec: '32 GB RAM / GPU dedicada / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores, Criadores e Usuários KDE',
    subcategories: ['IA/LLM', 'Imutável', 'Containers', 'Workstation'],
    repoUrl: 'https://github.com/ublue-os/aurora',
    downloadUrl: 'https://getaurora.dev/',
    implementationGuide: 'Documentação e seletor de imagem DX disponíveis em getaurora.dev/ e docs.getaurora.dev/.',
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 78, personalUse: 98, edgeComputing: 50 },
    metrics: { tokensPerSec: 'Alto (Containers)', vramUsage: 'Passthrough GPU', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar receitas ujust', command: 'ujust --list', description: 'Exibe utilitários de desenvolvimento e containerização.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Aurora DX', description: 'Acesse getaurora.dev/ e escolha imagem com ou sem NVIDIA.' },
      { title: 'Configurar devcontainers', description: 'Organize projetos IA/LLM isolados em containers ou Distrobox.' }
    ]
  },
  {
    id: 'omarchy-linux',
    position: 58,
    name: 'Omarchy Linux',
    focus: 'Distribuição opinativa Arch + Hyprland voltada a desenvolvedores modernos, fluxos de terminal, Neovim e execução ágil de agentes de código CLI.',
    advantages: [
      { tag: 'Tiling + Terminal first', explanation: 'Hyprland, Neovim e Alacritty pré-afinados para operar múltiplos agentes CLI lado a lado.' },
      { tag: 'Base Arch rolling', explanation: 'Acesso rápido aos pacotes mais novos de CUDA, ROCm, Ollama e CLIs de IA.' },
      { tag: 'Produtividade extrema', explanation: 'Atalhos consistentes e zero distração para coding e agentes.' }
    ],
    examples: 'Estação de coding agentic (OpenCode, Cline, Aider, Claude Code), Workflow Hyprland',
    detailedExamples: [
      { title: 'Multi-Painel de Agentes CLI', description: 'Gerencie terminal, editor Neovim e servidores Ollama/vLLM em janelas organizadas.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '16–64 GB RAM / GPU dedicada / NVMe SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Desenvolvedores, Engenheiros de Software e Power Users',
    subcategories: ['IA/LLM', 'Agentes', 'Rolling Release', 'Workstation'],
    repoUrl: 'https://github.com/omacom/omarchy',
    downloadUrl: 'https://omarchy.org/',
    implementationGuide: 'ISOs oficiais e código-fonte do instalador disponíveis via omarchy.org/ e github.com/omacom/omarchy-iso.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 78, personalUse: 96, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Rolling (Arch)', vramUsage: 'Overhead Mínimo', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo pacman -Syu', description: 'Sincroniza pacotes Arch e ferramentas CLI de IA.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Omarchy', description: 'Acesse omarchy.org/ ou github.com/omacom/omarchy-iso.' },
      { title: 'Configurar atalhos e agentes', description: 'Instale Ollama/CLIs desejadas via pacman/AUR.' }
    ]
  },
  {
    id: 'biglinux',
    position: 59,
    name: 'BigLinux (Brasil)',
    focus: 'Distribuição brasileira baseada em Manjaro/Arch + KDE Plasma com central de controle repleta de atalhos fáceis para IA local/web, Docker e drivers GPU.',
    advantages: [
      { tag: 'Integração IA amigável', explanation: 'Facilita acesso a assistentes de IA, apps web e ferramentas Docker/LLM locais.' },
      { tag: 'Excelente UX em PT-BR', explanation: 'Desenvolvimento brasileiro ativo com foco em facilidade e performance.' },
      { tag: 'Base Arch/Manjaro', explanation: 'Kernels atualizados e boa detecção de GPUs NVIDIA e AMD.' }
    ],
    examples: 'Desktop produtivo em português com IA, Transição fácil Windows → Linux IA',
    detailedExamples: [
      { title: 'Estação IA Plug-and-Play BR', description: 'Use a loja e o painel de controle para subir Docker e apps de IA sem complicação.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 30 GB Disco',
    hardwareRec: '16–32 GB RAM / GPU NVIDIA ou AMD / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes, Usuários Brasileiros e Entusiastas',
    subcategories: ['IA/LLM', 'Workstation', 'Geral'],
    repoUrl: 'https://github.com/biglinux',
    downloadUrl: 'https://www.biglinux.com.br/',
    implementationGuide: 'Baixe a ISO oficial em biglinux.com.br/ escolhendo a opção de kernel adequado ao seu hardware.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 50, personalUse: 98, edgeComputing: 40 },
    metrics: { tokensPerSec: 'Conforme Hardware', vramUsage: 'Baixo Overhead', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo pacman -Syu', description: 'Atualiza pacotes e drivers gráficos.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO BigLinux', description: 'Acesse biglinux.com.br/.' },
      { title: 'Ativar drivers e IA', description: 'Use o Big Store / Centro de Controle para drivers GPU e apps Docker.' }
    ]
  },
  {
    id: 'garuda-linux',
    position: 60,
    name: 'Garuda Linux',
    focus: 'Distribuição Arch rolling focada em performance com kernel Zen, snapshots automáticos Btrfs (seguros contra quebras de CUDA/ROCm) e fácil acesso ao AUR.',
    advantages: [
      { tag: 'Rollback Btrfs automático', explanation: 'Reverta instantaneamente caso uma atualização de driver GPU ou ROCm cause problemas.' },
      { tag: 'Kernel Zen + performance', explanation: 'Responsividade elevada em desktops híbridos de jogos e IA local.' },
      { tag: 'Acesso rápido ao AUR', explanation: 'Instale Ollama, ComfyUI, llama.cpp e toolkits recentes facilmente.' }
    ],
    examples: 'Desktop híbrido gaming + LLMs locais, Experimentação segura de drivers CUDA/ROCm',
    detailedExamples: [
      { title: 'Lab Seguro de Drivers GPU', description: 'Teste novas versões de CUDA/ROCm/kernels com rollback instantâneo no menu de boot.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 30 GB Disco',
    hardwareRec: '16–64 GB RAM / GPU NVIDIA/AMD / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Gamers, Entusiastas de IA e Power Users',
    subcategories: ['IA/LLM', 'Performance', 'Rolling Release', 'GPU/CUDA', 'ROCm'],
    repoUrl: 'https://gitlab.com/garuda-linux',
    downloadUrl: 'https://garudalinux.org/',
    implementationGuide: 'Edições KDE Dragonized e GNOME recomendadas; snapshots Snapper funcionam nativamente desde o primeiro boot.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 72, personalUse: 98, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Alto (Arch/Zen)', vramUsage: 'Nativo GPU', latency: 'Ultra-baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar com snapshot', command: 'garuda-update', description: 'Atualiza o sistema gerando ponto de restauração Btrfs.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Garuda', description: 'Acesse garudalinux.org/.' },
      { title: 'Instalar drivers e LLMs', description: 'Use o Garuda Gamer/Assistant e AUR para Ollama/ComfyUI.' }
    ]
  },
  {
    id: 'endeavouros',
    position: 61,
    name: 'EndeavourOS',
    focus: 'Base Arch Linux enxuta e próxima do vanilla com instalador rápido, ideal para montar stacks limpas de CUDA, AMD ROCm e Strix Halo (gfx1151).',
    advantages: [
      { tag: 'Arch enxuto e limpo', explanation: 'Controle total sem bloat para dedicar RAM e VRAM exclusivamente à inferência.' },
      { tag: 'Kernels mais novos', explanation: 'Recebe correções KFD/TTM e firmware AMD/NVIDIA muito antes de distros estáveis.' },
      { tag: 'Comunidade ativa', explanation: 'Forte suporte da comunidade Arch e wiki completa para VFIO/ROCm/CUDA.' }
    ],
    examples: 'Mini-PCs AMD Strix Halo para LLMs, Estação minimalista CUDA/ROCm, Build customizado',
    detailedExamples: [
      { title: 'Base Limpa para Strix Halo', description: 'Acesso ágil ao kernel 6.18.4+ e ferramentas amd-ttm para liberar até 128 GB para modelos locais.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 15 GB Disco',
    hardwareRec: '32–128 GB RAM / GPU NVIDIA ou AMD ROCm / NVMe',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas, Engenheiros de ML e Usuários Arch',
    subcategories: ['IA/LLM', 'Rolling Release', 'ROCm', 'GPU/CUDA', 'Minimalista'],
    repoUrl: 'https://github.com/endeavouros-team',
    downloadUrl: 'https://endeavouros.com/',
    implementationGuide: 'Escolha o desktop desejado no instalador Calamares (online) e habilite ROCm ou CUDA via pacman/AUR.',
    applicabilityMetrics: { enterpriseReady: 52, researchFocus: 88, personalUse: 98, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Alto (Overhead Mín.)', vramUsage: 'Máximo Livre', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar utilitário TTM AMD', command: 'pipx install amd-debug-tools', description: 'Consulta limites de memória compartilhada (GTT/TTM) em APUs AMD.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO EndeavourOS', description: 'Acesse endeavouros.com/.' },
      { title: 'Instalar stack GPU', description: 'Adicione `nvidia` + `cuda` ou `rocm-hip-sdk` + `ollama`.' }
    ]
  },
  {
    id: 'nobara-linux',
    position: 62,
    name: 'Nobara Linux',
    focus: 'Distribuição baseada em Fedora criada por GloriousEggroll com patches de performance, drivers GPU simplificados e ótima base para criadores, gaming e ComfyUI.',
    advantages: [
      { tag: 'Drivers GPU simplificados', explanation: 'Assistente próprio facilita instalação de drivers NVIDIA e codecs multimídia.' },
      { tag: 'Base Fedora atual', explanation: 'Equilíbrio sólido entre kernels recentes e estabilidade para workloads GPU.' },
      { tag: 'Foco em criadores', explanation: 'Ótimo ambiente para combinar geração de imagem/vídeo (ComfyUI) e uso diário.' }
    ],
    examples: 'Workstation híbrida gaming + geração de imagem/vídeo IA, Criadores de conteúdo',
    detailedExamples: [
      { title: 'PC de Criação & IA Local', description: 'Execute ComfyUI, Blender e modelos LLM com drivers e codecs prontos.' }
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 40 GB Disco',
    hardwareRec: '32 GB RAM / GPU 12–24 GB VRAM / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Criadores de Conteúdo, Gamers e Entusiastas de IA',
    subcategories: ['IA/LLM', 'Performance', 'GPU/CUDA', 'Workstation'],
    repoUrl: 'https://github.com/Nobara-Project',
    downloadUrl: 'https://nobaraproject.org/',
    implementationGuide: 'Escolha a variante Official, KDE ou GNOME (com opção NVIDIA dedicada) em nobaraproject.org.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 68, personalUse: 96, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Alto (Fedora/Patches)', vramUsage: 'Nativo GPU', latency: 'Ultra-baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar Nobara', command: 'nobara-sync cli', description: 'Sincroniza atualizações do sistema mantendo patches Nobara.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Nobara', description: 'Acesse nobaraproject.org/ e escolha variante NVIDIA se necessário.' },
      { title: 'Instalar ferramentas IA', description: 'Suba Ollama, ComfyUI ou Docker com GPU passthrough.' }
    ]
  },
  {
    id: 'tuxedo-os',
    position: 63,
    name: 'TUXEDO OS',
    focus: 'Distribuição Ubuntu + KDE Plasma mantida pela TUXEDO Computers com kernels mais recentes, ótimo suporte a laptops modernos e GPUs NVIDIA/AMD para IA móvel.',
    advantages: [
      { tag: 'Base Ubuntu + kernel novo', explanation: 'Estabilidade Debian/Ubuntu combinada a kernels atualizados para hardware recente.' },
      { tag: 'Controle térmico/energia', explanation: 'TUXEDO Control Center ajusta perfis de CPU/GPU para sessões longas de inferência.' },
      { tag: 'Drivers fáceis', explanation: 'Configuração limpa de GPUs híbridas sem complicar instalação de CUDA.' }
    ],
    examples: 'Notebook de desenvolvimento IA/ML, Estação KDE estável e silenciosa',
    detailedExamples: [
      { title: 'Laptop IA com Controle Térmico', description: 'Ajuste perfis de energia e ventilação enquanto roda agentes e modelos locais.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 30 GB Disco',
    hardwareRec: '32–64 GB RAM / GPU NVIDIA RTX / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Móveis, Engenheiros de ML e Usuários KDE',
    subcategories: ['IA/LLM', 'Workstation', 'GPU/CUDA', 'Geral'],
    repoUrl: 'https://gitlab.com/tuxedocomputers',
    downloadUrl: 'https://www.tuxedocomputers.com/en/TUXEDO-OS_1.tuxedo',
    implementationGuide: 'Funciona perfeitamente tanto em notebooks TUXEDO quanto em PCs e laptops de outras marcas.',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 70, personalUse: 96, edgeComputing: 55 },
    metrics: { tokensPerSec: 'Alto (CUDA/KDE)', vramUsage: 'Nativo GPU', latency: 'Baixa', efficiency: 'Alta (Energia)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo apt update && sudo apt full-upgrade', description: 'Atualiza pacotes e kernel otimizado TUXEDO.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO TUXEDO OS', description: 'Acesse tuxedocomputers.com/en/TUXEDO-OS_1.tuxedo.' },
      { title: 'Configurar drivers', description: 'Use o instalador/driver manager e instale Ollama ou CUDA Toolkit.' }
    ]
  }
];
