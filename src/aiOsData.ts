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

const ADDITIONAL_AGENTIC_PLATFORMS: Platform[] = [
  {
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
  },
  {
    id: 'letta-agent-os',
    position: 22,
    name: 'Letta (The OS for LLM Agents)',
    focus: 'Plataforma e sistema operacional de memória para agentes LLM (evolução do MemGPT) que implementa hierarquia de memória virtual (RAM vs Disco), processos persistentes e ferramentas de sistema.',
    advantages: [
      { tag: 'Memória Hierárquica Virtual', explanation: 'Gerencia contexto além dos limites da janela do LLM com camadas de memória emuladas estilo RAM e armazenamento persistente.' },
      { tag: 'Processos Persistentes', explanation: 'Agentes operam como processos contínuos que mantêm estado, histórico e aprendizado contínuo através de sessões e reinicializações.' },
      { tag: 'Ferramentas & File System', explanation: 'Agentes possuem chamadas nativas de sistema, filesystem virtual e integração com clientes REST e SDKs Python.' },
    ],
    examples: 'Agentes com memória de longo prazo, Assistentes operacionais persistentes, Workflows multi-agente com estado compartilhado',
    detailedExamples: [
      { title: 'Agente com Memória Infinita', description: 'Crie agentes que relembram interações passadas, preferências do usuário e regras de negócio sem estourar o limite de tokens.' },
    ],
    hardwareMin: '4 GB RAM / Python 3.10+ / 10 GB Disco',
    hardwareRec: '16–32 GB RAM / GPU dedicada (Ollama/vLLM) / NVMe',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de IA, Desenvolvedores de Agentes e Pesquisadores de Memória',
    subcategories: ['IA/LLM', 'Agentes', 'OpenSource', 'Pesquisa'],
    repoUrl: 'https://github.com/letta-ai/letta',
    downloadUrl: 'https://github.com/letta-ai/letta',
    installCommand: 'pip install letta && letta run',
    implementationGuide: 'Disponível via pip (pip install letta) ou imagem Docker oficial (letta/letta). Conecta-se a Ollama, vLLM, LM Studio ou APIs remotas.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 95, personalUse: 90, edgeComputing: 45 },
    metrics: { tokensPerSec: 'Depende do Backend', vramUsage: 'Gerenciado (RAM/Disco)', latency: 'Baixa', efficiency: 'Alta (Memória)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar e iniciar Letta', command: 'pip install letta && letta run', description: 'Inicia o servidor e ambiente do Letta localmente na porta 8283.' },
      { title: 'Subir via Docker', command: 'docker run -p 8283:8283 -v ~/.letta:/root/.letta letta/letta', description: 'Executa o servidor Letta em container persistente com dados salvos.' },
    ],
    installationSteps: [
      { title: 'Instalar pacote', description: 'Execute pip install letta em ambiente Python 3.10+ ou use imagem Docker oficial.' },
      { title: 'Configurar LLM', description: 'Defina o backend (Ollama, vLLM ou provedor em nuvem) nas configurações.' },
      { title: 'Iniciar servidor de agentes', description: 'Execute letta run para abrir o servidor de processos e API.' },
    ],
  },
  {
    id: 'vstorm-agentic-os',
    position: 23,
    name: 'Agentic-OS (vStorm)',
    focus: 'Sistema operacional self-hosted de código aberto construído sobre Pydantic AI para orquestrar colegas digitais autônomos com MCP, automação de navegador e trilha de auditoria.',
    advantages: [
      { tag: 'Ecossistema MCP Nativo', explanation: 'Conexão direta a milhares de servidores Model Context Protocol para acesso a bancos de dados, APIs e ferramentas empresariais.' },
      { tag: 'Automação de Navegador', explanation: 'Agentes equipados com headless browser seguro para extração de dados, navegação e execução web automatizada.' },
      { tag: 'Governança & Orçamento', explanation: 'Controle granular de limites de tokens, aprovações humanas e auditoria de ações por agente.' },
    ],
    examples: 'Colegas de trabalho digitais autônomos, Orquestração corporativa com MCP, Automação de tarefas web complexas',
    detailedExamples: [
      { title: 'Time Digital com Conectores MCP', description: 'Orquestre agentes que leem documentação interna, acionam APIs via MCP e geram relatórios com aprovação humana.' },
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 30 GB SSD',
    hardwareRec: '16–64 GB RAM / 8+ núcleos / NVMe SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas, Equipes de Automação e Engenheiros de Plataforma',
    subcategories: ['IA/LLM', 'Agentes', 'Enterprise', 'Cloud-Native'],
    repoUrl: 'https://github.com/vstorm-co/agenticos',
    downloadUrl: 'https://github.com/vstorm-co/agenticos',
    installCommand: 'git clone https://github.com/vstorm-co/agenticos.git && cd agenticos && docker compose up -d',
    implementationGuide: 'Deploy via Docker Compose oficial incluindo painel web, barramento de agentes e conectores MCP.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 78, personalUse: 75, edgeComputing: 40 },
    metrics: { tokensPerSec: 'API / Local', vramUsage: 'Conforme Provedor', latency: 'Baixa', efficiency: 'Alta (Pydantic)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Clonar e subir stack', command: 'git clone https://github.com/vstorm-co/agenticos.git && cd agenticos && docker compose up -d', description: 'Inicia o Agentic-OS completo com banco de dados e UI.' },
      { title: 'Ver logs dos agentes', command: 'docker compose logs -f agentic-os', description: 'Acompanha a execução e chamadas de ferramentas dos agentes.' },
    ],
    installationSteps: [
      { title: 'Clonar repositório', description: 'Baixe o código-fonte oficial em github.com/vstorm-co/agenticos.' },
      { title: 'Configurar variáveis .env', description: 'Defina suas chaves de LLM ou endpoints vLLM/Ollama locais.' },
      { title: 'Iniciar containers', description: 'Suba o ambiente com docker compose up -d e acesse a interface web.' },
    ],
  },
  {
    id: 'agentsea-agentdesk',
    position: 24,
    name: 'AgentDesk (AgentSea)',
    focus: 'Ambiente e sistema operacional desktop virtual sob medida para agentes de uso de computador (Computer-Use), com daemon de sistema agentd e protocolo DeviceBay.',
    advantages: [
      { tag: 'Virtual Desktop para Agentes', explanation: 'Ambiente X11/Wayland sob controle programático para cliques de mouse, digitação e inspeção de telas em tempo real.' },
      { tag: 'Daemon agentd & DeviceBay', explanation: 'API padronizada para Claude 3.5/3.7 Computer Use e agentes de visão controlarem a GUI do sistema operacional.' },
      { tag: 'Isolamento por VM/Container', explanation: 'Execução de tarefas desktop arriscadas dentro de sandboxes seguras sem tocar no host físico do desenvolvedor.' },
    ],
    examples: 'Agentes de computer-use autônomos, Testes automatizados de UI, Agentes que operam softwares legados desktop',
    detailedExamples: [
      { title: 'Sandbox para Computer-Use', description: 'Forneça um desktop completo para Claude operar navegadores, softwares de escritório e editores sem riscos ao seu PC.' },
    ],
    hardwareMin: '8 GB RAM / 4 núcleos / 30 GB Disco',
    hardwareRec: '16–32 GB RAM / Aceleração GPU / NVMe',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores de Computer-Use, Engenheiros QA e Pesquisadores de UI Agents',
    subcategories: ['IA/LLM', 'Agentes', 'Workstation', 'Pesquisa'],
    repoUrl: 'https://github.com/agentsea/agentdesk',
    downloadUrl: 'https://github.com/agentsea/agentdesk',
    installCommand: 'pip install agentdesk && agentdesk run',
    implementationGuide: 'Instale via pip ou use a CLI para provisionar desktops virtuais em instâncias locais QEMU/Docker ou na nuvem.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 96, personalUse: 88, edgeComputing: 45 },
    metrics: { tokensPerSec: 'Visão + Ação', vramUsage: 'GPU Opcional', latency: 'Ultra-baixa (Local)', efficiency: 'Alta (agentd)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar CLI AgentDesk', command: 'pip install agentdesk', description: 'Instala as ferramentas de linha de comando do AgentDesk.' },
      { title: 'Criar desktop virtual', command: 'agentdesk create --name my-desktop', description: 'Provisiona uma sessão desktop virtual com daemon agentd ativo.' },
    ],
    installationSteps: [
      { title: 'Instalar AgentDesk', description: 'Instale a biblioteca via pip em ambiente Python.' },
      { title: 'Provisionar sessão', description: 'Inicie um desktop virtual localmente ou conecte à nuvem do AgentSea.' },
      { title: 'Conectar agente', description: 'Aponte seu script Claude Computer Use ou VLM para a porta do agentd.' },
    ],
  },
  {
    id: 'os-copilot-friday',
    position: 25,
    name: 'OS-Copilot / FRIDAY',
    focus: 'Framework e agente geral autônomo de SO (Shanghai AI Lab / Tsinghua) que interage com o sistema (shell, GUI, arquivos, web) e auto-constrói uma biblioteca cumulativa de skills.',
    advantages: [
      { tag: 'Auto-Evolução de Skills', explanation: 'Resolve novas tarefas e sintetiza scripts reutilizáveis que enriquecem continuamente o repositório de skills do sistema.' },
      { tag: 'Acesso Holístico ao SO', explanation: 'Opera simultaneamente via terminal bash/zsh, automação de GUI, gerenciamento de arquivos e navegador web.' },
      { tag: 'Agente Geral FRIDAY', explanation: 'Instância geral pronta para executar fluxos complexos multi-aplicativos sob instruções diretas em linguagem natural.' },
    ],
    examples: 'Automação geral do sistema operacional, Manipulação avançada de arquivos/planilhas/código, Agente pessoal auto-evolutivo',
    detailedExamples: [
      { title: 'Automação Multi-App Cumulativa', description: 'Peça ao FRIDAY para consolidar dados de planilhas, gerar gráficos em Python e disparar e-mails, salvando a skill para reuso futuro.' },
    ],
    hardwareMin: '4 GB RAM / Python 3.10+ / 15 GB Disco',
    hardwareRec: '16 GB RAM / LLM local ou API rápida',
    difficulty: 'Médio',
    targetAudience: 'Power Users, Pesquisadores de IA e Engenheiros de Automação de SO',
    subcategories: ['IA/LLM', 'Agentes', 'Pesquisa', 'OpenSource'],
    repoUrl: 'https://github.com/OS-Copilot/OS-Copilot',
    downloadUrl: 'https://github.com/OS-Copilot/OS-Copilot',
    installCommand: 'git clone https://github.com/OS-Copilot/OS-Copilot.git && pip install -e .',
    implementationGuide: 'Clonar o repositório oficial e instalar dependências; configurar chaves de LLM no arquivo .env.',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 98, personalUse: 94, edgeComputing: 40 },
    metrics: { tokensPerSec: 'API / Local', vramUsage: 'Conforme Modelo', latency: 'Baixa', efficiency: 'Excelente (Skills)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Clonar OS-Copilot', command: 'git clone https://github.com/OS-Copilot/OS-Copilot.git && cd OS-Copilot', description: 'Obtém o código-fonte oficial.' },
      { title: 'Executar FRIDAY', command: 'python -m oscopilot.run --task "analisar arquivos e gerar relatório"', description: 'Inicia o agente FRIDAY com instrução em linguagem natural.' },
    ],
    installationSteps: [
      { title: 'Clonar repositório', description: 'Clone github.com/OS-Copilot/OS-Copilot e acesse o diretório.' },
      { title: 'Instalar dependências', description: 'Execute pip install -e . em ambiente virtual Python.' },
      { title: 'Configurar e executar', description: 'Defina provedores de LLM e dispare comandos para o agente FRIDAY.' },
    ],
  },
  {
    id: 'openhands-sandbox',
    position: 26,
    name: 'OpenHands Sandbox OS',
    focus: 'Ambiente de sistema operacional sandbox isolado em Docker da All-Hands AI (ex-OpenDevin) projetado para agentes de engenharia de software autônomos executarem código e shell com segurança.',
    advantages: [
      { tag: 'Sandbox Linux Isolado', explanation: 'Executa comandos de terminal, instalação de pacotes e compilação dentro de containers sem risco ao host.' },
      { tag: 'Terminal, Editor & Preview', explanation: 'Stack completa com emulador de terminal, VS Code headless e servidor de preview web embutido.' },
      { tag: 'Suporte Multi-Agente', explanation: 'Compatível com agentes OpenHands, Claude Code, CodeAct e modelos de raciocínio de ponta.' },
    ],
    examples: 'Desenvolvimento de software autônomo, Resolução de issues GitHub em sandbox, Teste de código gerado por IA',
    detailedExamples: [
      { title: 'Engenheiro de Software em Sandbox', description: 'Delegue tarefas de refatoração, criação de testes e resolução de bugs com o agente rodando em ambiente Linux seguro.' },
    ],
    hardwareMin: '8 GB RAM / Docker instalado / 25 GB Disco',
    hardwareRec: '16–64 GB RAM / 8+ núcleos / SSD NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Engenheiros de Software, Equipes de DevOps e Desenvolvedores de Agentes',
    subcategories: ['IA/LLM', 'Agentes', 'Containers', 'Enterprise'],
    repoUrl: 'https://github.com/All-Hands-AI/OpenHands',
    downloadUrl: 'https://github.com/All-Hands-AI/OpenHands',
    installCommand: 'docker run -it --pull=always -e SANDBOX_USER_ID=$(id -u) -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock ghcr.io/all-hands-ai/openhands:main',
    implementationGuide: 'Execute uma única linha de comando Docker para subir a interface web, orquestrador e sandbox de execução.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 88, personalUse: 98, edgeComputing: 35 },
    metrics: { tokensPerSec: 'Alto (CodeAct)', vramUsage: 'Conforme Modelo', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Iniciar OpenHands via Docker', command: 'docker run -it --pull=always -e SANDBOX_USER_ID=$(id -u) -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock ghcr.io/all-hands-ai/openhands:main', description: 'Baixa e inicia o ambiente de desenvolvimento autônomo completo na porta 3000.' },
    ],
    installationSteps: [
      { title: 'Verificar Docker', description: 'Certifique-se de que o Docker daemon está ativo no sistema.' },
      { title: 'Rodar container oficial', description: 'Execute o comando docker run da imagem ghcr.io/all-hands-ai/openhands:main.' },
      { title: 'Abrir painel', description: 'Acesse http://localhost:3000 no navegador e configure sua chave de API.' },
    ],
  },
  {
    id: 'open-interpreter-01-os',
    position: 27,
    name: '01 OS (Open Interpreter)',
    focus: 'Ecossistema de sistema operacional de interface por voz e ação no computador (Open Interpreter) para hardware dedicado (01 Light) ou servidores locais de automação por agentes.',
    advantages: [
      { tag: 'Controle de SO por Voz', explanation: 'Executa comandos no computador, abre apps, edita arquivos e navega na web a partir de voz natural.' },
      { tag: 'Hardware 01 & Local Server', explanation: 'Pilha aberta para rodar o servidor em Linux/Mac com clientes físicos ESP32 ou direto no desktop.' },
      { tag: 'Local-First & Offline', explanation: 'Suporta modelos locais (Ollama, llama.cpp) garantindo privacidade total na automação do sistema operacional.' },
    ],
    examples: 'Assistente de voz local para computador, Automação de tarefas de desktop hands-free, Dispositivos de IA embarcada',
    detailedExamples: [
      { title: 'Controle Total do PC por Voz', description: 'Fale com seu computador para resumir abas abertas, converter arquivos de mídia ou disparar scripts locais sem tocar no teclado.' },
    ],
    hardwareMin: '4 GB RAM / Microfone / 10 GB Disco',
    hardwareRec: '16–32 GB RAM / GPU dedicada para LLM local',
    difficulty: 'Fácil',
    targetAudience: 'Makers, Entusiastas de Computação por Voz e Usuários de Automação Local',
    subcategories: ['IA/LLM', 'Agentes', 'OpenSource', 'Workstation'],
    repoUrl: 'https://github.com/openinterpreter/01',
    downloadUrl: 'https://github.com/openinterpreter/01',
    installCommand: 'pip install open-interpreter && 01 run',
    implementationGuide: 'Instale via pip ou clone o repositório oficial do projeto 01 para sincronizar servidor local e dispositivos companion.',
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 85, personalUse: 98, edgeComputing: 80 },
    metrics: { tokensPerSec: 'Tempo Real (Áudio)', vramUsage: '4–16 GB Local', latency: 'Ultra-baixa (Local)', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar Open Interpreter', command: 'pip install open-interpreter', description: 'Instala o pacote do interpretador de código e automação.' },
      { title: 'Executar com modelo local', command: 'interpreter --local', description: 'Inicia sessão conversacional com Ollama local.' },
    ],
    installationSteps: [
      { title: 'Instalar interpretador', description: 'Execute pip install open-interpreter no seu terminal.' },
      { title: 'Configurar microfone/áudio', description: 'Valide dispositivos de entrada caso use o modo de fala.' },
      { title: 'Executar tarefas', description: 'Abra interpreter para interagir por texto ou 01 run para o ecossistema de voz.' },
    ],
  },
];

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

  // Sistemas Agênticos (10)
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
  'letta-agent-os': {
    category: 'agentic',
    driverStack: 'Runtime Python 3.10+ / Docker; conecta-se a servidores locais (vLLM/Ollama) ou provedores em nuvem',
    flashAttention: 'Herdado do backend de inferência local (vLLM/PyTorch com CUDA 12+ SM80+ ou ROCm 6+)',
    sageAttention: 'Suportado se o backend local utilizar GPU NVIDIA SM80+ com Triton ≥ 3.0.',
    agentReadiness: 'Nativo: hierarquia de memória virtual estilo RAM/Swap, processos persistentes e tool calling contínuo.',
  },
  'vstorm-agentic-os': {
    category: 'agentic',
    driverStack: 'Docker Compose / Python 3.11+ / Pydantic AI com conectores MCP e navegador headless',
    flashAttention: 'Conforme o provedor/motor de inferência conectado (local via Ollama/vLLM ou cloud)',
    sageAttention: 'Aplicável se o runtime local utilizar GPU NVIDIA SM80+ com Triton ≥ 3.0.',
    agentReadiness: 'Nativo: orquestração multi-agente, milhares de servidores MCP, automação web e auditoria de ações.',
  },
  'agentsea-agentdesk': {
    category: 'agentic',
    driverStack: 'Host Linux com X11/Wayland headless, daemon agentd e suporte a GPU passthrough',
    flashAttention: 'Compatível em nós com GPU NVIDIA SM80+ (CUDA 12+) para modelos VLM locais',
    sageAttention: 'Somente com GPU NVIDIA SM80+ (PyTorch ≥ 2.3, Triton ≥ 3.0). Sem suporte em AMD/CPU.',
    agentReadiness: 'Nativo: virtual desktop sob DeviceBay protocol para agentes de computer-use e visão.',
  },
  'os-copilot-friday': {
    category: 'agentic',
    driverStack: 'Python 3.10+ sobre Linux/macOS/Windows com acesso direto a terminal, GUI e browser',
    flashAttention: 'Herdado do motor local de inferência (CUDA SM80+ ou ROCm 6+) quando não usar API',
    sageAttention: 'Somente em backends locais com GPU NVIDIA SM80+ (Triton ≥ 3.0).',
    agentReadiness: 'Nativo: agente FRIDAY com auto-aprendizado e biblioteca auto-sintetizada de skills do SO.',
  },
  'openhands-sandbox': {
    category: 'agentic',
    driverStack: 'Docker containerizado (ghcr.io/all-hands-ai/openhands) com suporte a GPU passthrough',
    flashAttention: 'Depende do backend de inferência configurado para os agentes de software',
    sageAttention: 'Aplicável apenas em servidores locais de inferência com GPU NVIDIA SM80+ (Triton ≥ 3.0).',
    agentReadiness: 'Nativo: sandbox seguro com bash, VS Code headless, preview de apps e agentes de software.',
  },
  'open-interpreter-01-os': {
    category: 'agentic',
    driverStack: 'Python 3.10+ / Linux/macOS com suporte a áudio, microfone e execução local de código',
    flashAttention: 'Suportado via Ollama/llama.cpp com GPU NVIDIA SM80+ (CUDA 12+) ou ROCm 6+',
    sageAttention: 'Somente com GPU NVIDIA SM80+ no backend local (PyTorch ≥ 2.3, Triton ≥ 3.0).',
    agentReadiness: 'Nativo: interface de voz push-to-talk (01 Light) e execução autônoma de tarefas no SO.',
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
  [...UPDATED_AI_DISTROS, ...ADDITIONAL_AGENTIC_PLATFORMS].map((p, index) => ({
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
