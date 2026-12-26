import { Platform } from './types';
import { EXTRA_DISTRO_PLATFORMS } from './distroDataExtra';
import { attachDistroMedia } from './distroMedia';

const BASE_DISTRO_PLATFORMS: Platform[] = [
  {
    id: 'alpine-linux',
    position: 1,
    name: 'Alpine Linux',
    focus: 'Minimalista e focado em segurança, ideal para containers e edge computing.',
    advantages: [
      { tag: 'Ultra-leve', explanation: 'Ocupa cerca de 130MB em disco.' },
      { tag: 'Seguro', explanation: 'Utiliza musl libc e busybox, reduzindo a superfície de ataque.' },
      { tag: 'Rápido', explanation: 'Boot e execução extremamente velozes.' }
    ],
    examples: 'Ideal para hosts Docker/LXC ultra-leves ou como nó de borda (Edge).',
    detailedExamples: [
      { title: 'Host de Microserviços', description: 'Base perfeita para clusters Docker onde cada MB conta.' },
      { title: 'Edge Gateway', description: 'Roda em hardware embarcado com recursos limitados.' }
    ],
    hardwareMin: '128 MB RAM / 1 núcleo / 512 MB Disco',
    hardwareRec: '512 MB RAM / 1 núcleo / 2 GB Disco',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins e Desenvolvedores Cloud-Native',
    subcategories: ['Minimalista', 'Imutável', 'Cloud-Native'],
    repoUrl: 'https://gitlab.alpinelinux.org/alpine/aports',
    downloadUrl: 'https://alpinelinux.org/downloads/',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 80, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'Acesso via SFTP recomendado para transferência segura de arquivos.' },
      cli: { description: 'Gerenciamento remoto via SSH.', script: 'ssh root@<alpine-ip>' }
    },
    commands: [
      { title: 'Instalar Pacote', command: 'apk add <pacote>', description: 'Gerenciador de pacotes ultra-rápido do Alpine.' },
      { title: 'Verificar Serviços', command: 'rc-status', description: 'Lista o status dos serviços gerenciados pelo OpenRC.' },
      { title: 'Configurar Rede', command: 'setup-interfaces', description: 'Script interativo para configuração de rede.' }
    ],
    installationSteps: [
      { title: 'Download ISO', description: 'Baixe a versão "Standard" ou "Extended" do site oficial.' },
      { title: 'Gravar Mídia', description: 'Use o Rufus ou Etcher para criar um pendrive bootável.' },
      { title: 'Executar Setup', description: 'Dê boot e digite `setup-alpine` para iniciar o assistente de instalação.' }
    ]
  },
  {
    id: 'talos-linux',
    position: 2,
    name: 'Talos Linux',
    focus: 'Sistema operacional moderno focado exclusivamente em Kubernetes.',
    advantages: [
      { tag: 'API-Managed', explanation: 'Gerenciado via API, sem SSH ou shell local.' },
      { tag: 'Imutável', explanation: 'Sistema de arquivos read-only para máxima segurança.' },
      { tag: 'K8s Native', explanation: 'Projetado especificamente para rodar Kubernetes.' }
    ],
    examples: 'Para quem quer rodar um cluster K8s de produção em casa (HomeLab avançado).',
    detailedExamples: [
      { title: 'Cluster K8s de Produção', description: 'Ambientes onde a segurança e a automação são críticas.' },
      { title: 'HomeLab K8s', description: 'Aprenda Kubernetes em um sistema que força as melhores práticas.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 10 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB Disco',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Plataforma e DevOps',
    subcategories: ['Kubernetes', 'Imutável', 'Cloud-Native'],
    repoUrl: 'https://github.com/siderolabs/talos',
    downloadUrl: 'https://www.talos.dev/latest/introduction/getting-started/',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 60, personalUse: 50, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (K8s)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via API/talosctl.', script: 'talosctl apply-config --file <config.yaml>' }
    },
    implementationGuide: 'Sem SSH nem shell local; provisione e atualize declarativamente via talosctl e arquivos YAML.',
    commands: [
      { title: 'Aplicar config', command: 'talosctl apply-config --insecure --nodes <ip> --file controlplane.yaml', description: 'Configura o nó remotamente via API.' },
      { title: 'Dashboard em tempo real', command: 'talosctl dashboard --nodes <ip>', description: 'Monitora métricas, rede e serviços.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO ou Image Factory', description: 'Acesse talos.dev para gerar ISO com extensões necessárias.' },
      { title: 'Gerar configs YAML', description: 'Execute talosctl gen config <cluster> https://<ip>:6443.' },
      { title: 'Bootstrap do cluster', description: 'Aplique o YAML e execute talosctl bootstrap.' }
    ]
  },
  {
    id: 'flatcar-linux',
    position: 3,
    name: 'Flatcar Container Linux',
    focus: 'Distribuição imutável focada em containers com atualizações automáticas.',
    advantages: [
      { tag: 'Partição A/B', explanation: 'Atualizações sem falhas com rollback automático.' },
      { tag: 'Cloud-Init', explanation: 'Provisionamento declarativo via Ignition.' },
      { tag: 'Estabilidade', explanation: 'Focado em 99.9% de uptime para workloads Docker.' }
    ],
    examples: 'Servidores que precisam de alta disponibilidade rodando Docker/Podman.',
    detailedExamples: [
      { title: 'Cluster de Containers', description: 'Infraestrutura escalável com gestão centralizada.' },
      { title: 'Nós de Worker', description: 'Ideal para workers de clusters que precisam de auto-update.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '2 GB RAM / 2 núcleos / 20 GB Disco',
    difficulty: 'Médio',
    targetAudience: 'Operadores de Infraestrutura',
    subcategories: ['Containers', 'Imutável', 'Cloud-Native'],
    repoUrl: 'https://github.com/flatcar/flatcar',
    downloadUrl: 'https://www.flatcar.org/releases/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 30, personalUse: 40, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'Acesso SFTP para gestão de arquivos.' },
      cli: { description: 'Acesso SSH padrão.', script: 'ssh core@<flatcar-ip>' }
    },
    implementationGuide: 'Sucessor comunitário do CoreOS com /usr somente-leitura, atualizações A/B e provisionamento via Butane/Ignition.',
    commands: [
      { title: 'Checar versão e canal', command: 'cat /etc/os-release && update_engine_client -status', description: 'Verifica canal Stable/Beta/Alpha e status de updates A/B.' },
      { title: 'Rodar container', command: 'docker run -d --restart=always -p 80:80 nginx', description: 'Executa workloads em container no host imutável.' }
    ],
    installationSteps: [
      { title: 'Baixar release', description: 'Acesse flatcar.org/releases/ (ISO, QEMU, AMI ou bare-metal).' },
      { title: 'Gerar Ignition', description: 'Converta seu YAML Butane para JSON Ignition com chaves SSH e serviços.' },
      { title: 'Instalar em disco', description: 'Execute flatcar-install -d /dev/sda -i config.ign.' }
    ]
  },
  {
    id: 'fedora-coreos',
    position: 4,
    name: 'Fedora CoreOS / Bottlerocket',
    focus: 'Sistemas "hardened" para automação de infraestrutura em larga escala.',
    advantages: [
      { tag: 'Segurança', explanation: 'Configurações "hardened" por padrão.' },
      { tag: 'Ignition', explanation: 'Provisionamento automático e declarativo.' },
      { tag: 'Auto-Update', explanation: 'Mantém o sistema sempre atualizado e seguro.' }
    ],
    examples: 'Automação de infraestrutura em larga escala em mini-PCs ou servidores.',
    detailedExamples: [
      { title: 'Frotas de Servidores', description: 'Gerencie centenas de nós de forma idêntica.' },
      { title: 'Mini-PCs (NUCs)', description: 'Transforme pequenos hardwares em potentes nós de cluster.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB Disco',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Arquitetos Cloud',
    subcategories: ['Cloud-Native', 'Segurança', 'Automação'],
    repoUrl: 'https://github.com/coreos/fedora-coreos-tracker',
    downloadUrl: 'https://getfedora.org/coreos/download/',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 50, personalUse: 40, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Média', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso via SSH.', script: 'ssh core@<fedora-coreos-ip>' }
    },
    implementationGuide: 'Provisionado exclusivamente via Ignition/Butane; suporta rpm-ostree e transições para ecossistema bootc.',
    commands: [
      { title: 'Status do ostree', command: 'rpm-ostree status', description: 'Mostra deployment atual e rollback disponível.' },
      { title: 'Compilar Butane', command: 'butane --pretty --strict config.bu > config.ign', description: 'Gera Ignition válido a partir de YAML.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem', description: 'Acesse getfedora.org/coreos/download/.' },
      { title: 'Criar Ignition', description: 'Defina chaves SSH, disco e serviços em Butane.' },
      { title: 'Executar coreos-installer', description: 'Instale a imagem com --ignition-file config.ign.' }
    ]
  },
  {
    id: 'debian-stable',
    position: 5,
    name: 'Debian (Stable)',
    focus: 'A base lendária para servidores estáveis e hipervisores.',
    advantages: [
      { tag: 'Estabilidade', explanation: 'Famoso por rodar anos sem necessidade de reboot.' },
      { tag: 'Vasto Repositório', explanation: 'Milhares de pacotes testados e seguros.' },
      { tag: 'Versatilidade', explanation: 'Roda em quase qualquer arquitetura de hardware.' }
    ],
    examples: 'A melhor base para rodar Proxmox manualmente ou uma stack KVM/Cockpit.',
    detailedExamples: [
      { title: 'Servidor de Arquivos', description: 'Confiabilidade total para seus dados.' },
      { title: 'Base para Proxmox', description: 'Instale o Proxmox sobre um Debian limpo para controle total.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 5 GB Disco',
    hardwareRec: '2 GB RAM / 2 núcleos / 20 GB Disco',
    difficulty: 'Fácil',
    targetAudience: 'Todos os níveis de Sysadmins',
    subcategories: ['Geral', 'Estável', 'Hipervisor Base'],
    repoUrl: 'https://salsa.debian.org/',
    downloadUrl: 'https://www.debian.org/distrib/',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 100, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Equilibrada' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'SFTP habilitado por padrão se o SSH estiver instalado.' },
      cli: { description: 'Acesso SSH padrão.', script: 'ssh user@<debian-ip>' }
    },
    commands: [
      { title: 'Atualizar Sistema', command: 'sudo apt update && sudo apt upgrade', description: 'Mantém o sistema e pacotes seguros.' },
      { title: 'Instalar KVM', command: 'sudo apt install qemu-kvm libvirt-daemon-system', description: 'Prepara o Debian para ser um hipervisor.' },
      { title: 'Verificar Logs', command: 'journalctl -xe', description: 'Ferramenta essencial para troubleshooting.' }
    ],
    installationSteps: [
      { title: 'NetInstall', description: 'Baixe a imagem pequena de instalação via rede.' },
      { title: 'Particionamento', description: 'Recomendado usar LVM ou ZFS para flexibilidade futura.' },
      { title: 'Seleção de Software', description: 'Marque apenas "SSH Server" e "Standard System Utilities" para um servidor limpo.' }
    ]
  },
  {
    id: 'ubuntu-server',
    position: 6,
    name: 'Ubuntu Server',
    focus: 'Equilíbrio entre software atualizado e estabilidade LTS.',
    advantages: [
      { tag: 'Hardware Moderno', explanation: 'Kernel sempre atualizado para suporte a novas CPUs/GPUs.' },
      { tag: 'LXD/Incus', explanation: 'Suporte nativo para excelente gestão de containers de sistema.' },
      { tag: 'GPU Passthrough', explanation: 'Facilidade para configurar hardware dedicado em VMs.' }
    ],
    examples: 'Inteligência Artificial, GPU Passthrough e gestão de containers.',
    detailedExamples: [
      { title: 'Estação de IA', description: 'Rode modelos LLM com suporte nativo a drivers NVIDIA.' },
      { title: 'Gaming VM', description: 'Passe sua GPU para uma VM Windows com performance nativa.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB Disco',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores e Entusiastas',
    subcategories: ['Geral', 'IA', 'LXD'],
    repoUrl: 'https://github.com/ubuntu',
    downloadUrl: 'https://ubuntu.com/download/server',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 90, personalUse: 100, edgeComputing: 70 },
    metrics: { tokensPerSec: 'Depende da GPU', vramUsage: 'Otimizado', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH padrão.', script: 'ssh user@<ubuntu-ip>' }
    },
    implementationGuide: 'Prefira sempre releases LTS para produção e use HWE quando precisar de kernel mais recente para GPUs/hardware.',
    commands: [
      { title: 'Atualizar sistema', command: 'sudo apt update && sudo apt upgrade -y', description: 'Aplica atualizações de segurança.' },
      { title: 'Instalar Docker/KVM', command: 'sudo apt install qemu-kvm libvirt-daemon-system docker.io', description: 'Prepara host para VMs e containers.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO LTS', description: 'Acesse ubuntu.com/download/server.' },
      { title: 'Instalar via Subiquity', description: 'Configure rede Netplan, disco e OpenSSH Server.' }
    ]
  },
  {
    id: 'rocky-alma-linux',
    position: 7,
    name: 'Rocky Linux / AlmaLinux',
    focus: 'Estabilidade Enterprise 1:1 com RHEL.',
    advantages: [
      { tag: 'Enterprise', explanation: 'Focado em compatibilidade com softwares corporativos.' },
      { tag: 'Longo Suporte', explanation: 'Ciclos de vida de até 10 anos.' },
      { tag: 'Performance', explanation: 'Otimizado para bancos de dados e redes pesadas.' }
    ],
    examples: 'Ambientes de simulação corporativa ou servidores de longa duração.',
    detailedExamples: [
      { title: 'Servidor de Banco de Dados', description: 'Estabilidade crítica para Oracle, PostgreSQL ou SAP.' },
      { title: 'Cluster HPC', description: 'Base sólida para computação de alto desempenho.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 100 GB Disco',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins Corporativos',
    subcategories: ['Enterprise', 'RHEL', 'Estável'],
    repoUrl: 'https://github.com/rocky-linux/rocky',
    downloadUrl: 'https://rockylinux.org/download',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 60, personalUse: 30, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Focada em I/O' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH padrão.', script: 'ssh user@<rocky-ip>' }
    },
    implementationGuide: 'Compatibilidade binária empresarial 1:1 com RHEL e ciclo de vida de até 10 anos por major release.',
    commands: [
      { title: 'Atualizar sistema', command: 'sudo dnf update -y', description: 'Aplica atualizações via DNF.' },
      { title: 'Ativar Cockpit', command: 'sudo dnf install cockpit && sudo systemctl enable --now cockpit.socket', description: 'Painel web de administração na porta 9090.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Minimal/DVD', description: 'Acesse rockylinux.org/download.' },
      { title: 'Instalar e habilitar SELinux', description: 'Configure particionamento LVM/XFS e firewalld.' }
    ]
  },
  {
    id: 'clear-linux',
    position: 8,
    name: 'Clear Linux (Intel)',
    focus: 'Performance extrema otimizada para processadores Intel.',
    advantages: [
      { tag: 'Performance', explanation: 'Até 20% superior em tarefas de CPU.' },
      { tag: 'Otimizado', explanation: 'Ajustado por engenheiros da Intel para hardware moderno.' },
      { tag: 'Stateless', explanation: 'Separação clara entre config do usuário e do sistema.' }
    ],
    examples: 'Transcodificação de vídeo (Plex/Jellyfin) ou compressão massiva de dados.',
    detailedExamples: [
      { title: 'Media Server', description: 'Transcodificação 4K ultra-rápida usando QuickSync.' },
      { title: 'Data Processing', description: 'Ideal para pipelines de dados que exigem CPU.' }
    ],
    hardwareMin: '2 GB RAM / Intel 8ª Geração / 20 GB Disco',
    hardwareRec: '8 GB RAM / Intel Recente / 50 GB Disco',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Power Users Intel',
    subcategories: ['Performance', 'Intel', 'Multimídia'],
    repoUrl: 'https://github.com/clearlinux',
    downloadUrl: 'https://clearlinux.org/downloads',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 80, personalUse: 90, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima (Intel)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH padrão.', script: 'ssh user@<clear-linux-ip>' }
    },
    implementationGuide: 'Utiliza o gerenciador swupd e bundles; destaque em workloads CPU-bound otimizados para instruções Intel.',
    commands: [
      { title: 'Atualizar SO', command: 'sudo swupd update', description: 'Atualiza o sistema stateless por delta.' },
      { title: 'Adicionar bundle', command: 'sudo swupd bundle-add containers-basic', description: 'Instala ferramentas de container.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Live Server', description: 'Acesse clearlinux.org/downloads.' },
      { title: 'Instalar via clr-installer', description: 'Siga o assistente de disco e rede.' }
    ]
  },
  {
    id: 'arch-linux-lts',
    position: 9,
    name: 'Arch Linux (LTS)',
    focus: 'Filosofia KISS com a estabilidade do kernel LTS.',
    advantages: [
      { tag: 'KISS', explanation: 'Instale apenas o que você realmente precisa.' },
      { tag: 'Kernel LTS', explanation: 'Garante que o sistema não quebre com atualizações frequentes.' },
      { tag: 'AUR', explanation: 'Acesso ao maior repositório de pacotes da comunidade.' }
    ],
    examples: 'Entusiastas que querem controle total sobre KVM/QEMU.',
    detailedExamples: [
      { title: 'Custom Hypervisor', description: 'Construa seu próprio sistema de virtualização do zero.' },
      { title: 'Gaming Host', description: 'Otimize cada detalhe para performance em jogos.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 5 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB Disco',
    difficulty: 'Muito Difícil',
    targetAudience: 'Entusiastas e Power Users',
    subcategories: ['Custom', 'KISS', 'Rolling Release'],
    repoUrl: 'https://gitlab.archlinux.org/',
    downloadUrl: 'https://archlinux.org/download/',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 90, personalUse: 100, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Customizável' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH padrão.', script: 'ssh user@<arch-ip>' }
    },
    implementationGuide: 'Combine com o pacote linux-lts e utilize a Arch Wiki como referência definitiva para KVM/VFIO.',
    commands: [
      { title: 'Atualizar sistema', command: 'sudo pacman -Syu', description: 'Sincroniza repositórios e atualiza pacotes.' },
      { title: 'Instalar KVM', command: 'sudo pacman -S qemu-full libvirt virt-manager', description: 'Instala stack de virtualização.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO', description: 'Acesse archlinux.org/download/.' },
      { title: 'Instalar com archinstall', description: 'Use o script guiado archinstall selecionando kernel linux-lts.' }
    ]
  },
  {
    id: 'dietpi',
    position: 10,
    name: 'DietPi',
    focus: 'Sistema ultra-leve para SBCs e mini-PCs com automação total.',
    advantages: [
      { tag: 'Automatizado', explanation: 'Scripts para instalar dezenas de serviços com um clique.' },
      { tag: 'Ultra-leve', explanation: 'Uso de RAM e CPU extremamente baixo.' },
      { tag: 'Multi-plataforma', explanation: 'Suporta Raspberry Pi, Orange Pi e x86.' }
    ],
    examples: 'Transformar computadores modestos em um "canivete suíço" de serviços.',
    detailedExamples: [
      { title: 'Home Server de Baixo Custo', description: 'Rode VPN, AdGuard e Docker em um hardware antigo.' },
      { title: 'Nó de Monitoramento', description: 'Ideal para agentes de monitoramento leves.' }
    ],
    hardwareMin: '128 MB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '1 GB RAM / 2 núcleos / 16 GB Disco',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Usuários de SBC',
    subcategories: ['SBC', 'Leve', 'Automação'],
    repoUrl: 'https://github.com/MichaIng/DietPi',
    downloadUrl: 'https://dietpi.com/#download',
    applicabilityMetrics: { enterpriseReady: 50, researchFocus: 40, personalUse: 100, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Excelente em SBCs' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH padrão.', script: 'ssh root@<dietpi-ip>' }
    },
    implementationGuide: 'Configuração inicial automatizada via dietpi.txt antes do primeiro boot.',
    commands: [
      { title: 'Loja de software', command: 'dietpi-software', description: 'Instala Docker, VPN, AdGuard e dezenas de apps otimizados.' },
      { title: 'Configurar sistema', command: 'dietpi-config', description: 'Ajusta rede, CPU, energia e serviços.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem', description: 'Escolha Raspberry Pi, Orange Pi ou PC x86 em dietpi.com/#download.' },
      { title: 'Gravar e iniciar', description: 'Conecte via SSH e finalize o assistente DietPi.' }
    ]
  },
  {
    id: 'freebsd',
    position: 12,
    name: 'FreeBSD',
    focus: 'O sistema Unix livre mais avançado para redes e segurança.',
    advantages: [
      { tag: 'Jails', explanation: 'Containers muito mais maduros e seguros que os do Linux.' },
      { tag: 'Networking', explanation: 'Stack de rede de alta performance e estabilidade.' },
      { tag: 'bhyve', explanation: 'Hipervisor nativo moderno e estável.' }
    ],
    examples: 'Servidores de rede, Firewalls customizados e virtualização estável.',
    detailedExamples: [
      { title: 'Firewall Customizado', description: 'Base para sistemas como pfSense e OPNsense.' },
      { title: 'Web Server de Alta Carga', description: 'Estabilidade Unix para servir conteúdo massivo.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB Disco',
    difficulty: 'Difícil',
    targetAudience: 'Administradores Unix e Redes',
    subcategories: ['Unix', 'Redes', 'Segurança'],
    repoUrl: 'https://github.com/freebsd/freebsd-src',
    downloadUrl: 'https://www.freebsd.org/where/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 80, personalUse: 60, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta em Redes' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso via SSH.', script: 'ssh user@<freebsd-ip>' }
    },
    implementationGuide: 'Use o FreeBSD Handbook oficial para configurar ZFS, Jails, firewall PF e virtualização bhyve.',
    commands: [
      { title: 'Atualizar pacotes', command: 'sudo pkg upgrade', description: 'Gerencia pacotes binários no FreeBSD.' },
      { title: 'Listar Jails', command: 'jls', description: 'Mostra containers Jails ativos.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO FreeBSD', description: 'Acesse freebsd.org/where/.' },
      { title: 'Instalar com Root-on-ZFS', description: 'Use o instalador bsdinstall selecionando ZFS.' }
    ]
  },
  {
    id: 'sel4',
    position: 13,
    name: 'seL4',
    focus: 'Micro-kernel verificado formalmente para segurança extrema.',
    advantages: [
      { tag: 'Verificado', explanation: 'Provado matematicamente como livre de bugs de segurança.' },
      { tag: 'Isolamento', explanation: 'Arquitetura que impede propagação de falhas entre componentes.' },
      { tag: 'Performance', explanation: 'O micro-kernel mais rápido do mundo.' }
    ],
    examples: 'Sistemas militares, médicos ou satélites (uso acadêmico/pesquisa).',
    detailedExamples: [
      { title: 'Sistemas Críticos', description: 'Controle de drones ou equipamentos médicos vitais.' },
      { title: 'Pesquisa em Segurança', description: 'Base para estudos avançados de isolamento de kernel.' }
    ],
    hardwareMin: '256 MB RAM / ARM ou x86 específico / 1 GB Disco',
    hardwareRec: '1 GB RAM / Hardware Suportado / 5 GB Disco',
    difficulty: 'Muito Difícil',
    targetAudience: 'Pesquisadores e Engenheiros de Sistemas Críticos',
    subcategories: ['Micro-kernel', 'Segurança', 'Pesquisa'],
    repoUrl: 'https://github.com/seL4/seL4',
    downloadUrl: 'https://sel4.systems/Download/',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 100, personalUse: 10, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Tempo Real', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    deployDetails: {
      cli: { description: 'Acesso via console serial ou depuração JTAG.' }
    },
    implementationGuide: 'Utilizado como base para sistemas embarcados críticos, hipervisores seguros e pesquisa formal.',
    commands: [
      { title: 'Clonar tutoriais', command: 'git clone https://github.com/seL4/sel4-tutorials.git', description: 'Obtém exemplos oficiais compiláveis.' }
    ],
    installationSteps: [
      { title: 'Preparar toolchain', description: 'Siga sel4.systems/Download/ para ambiente Docker de build.' },
      { title: 'Testar em QEMU', description: 'Execute imagens seL4 simuladas antes de hardware dedicado.' }
    ]
  },
  {
    id: 'nixos',
    position: 14,
    name: 'NixOS',
    focus: 'Distribuição declarativa baseada no gerenciador de pacotes Nix.',
    advantages: [
      { tag: 'Declarativo', explanation: 'Descreva todo o seu servidor em um único arquivo .nix.' },
      { tag: 'Reprodutível', explanation: 'Garanta que o sistema seja idêntico em qualquer hardware.' },
      { tag: 'Rollbacks', explanation: 'Qualquer mudança pode ser revertida instantaneamente.' }
    ],
    examples: 'Sysadmins que odeiam configurar servidores manualmente repetidas vezes.',
    detailedExamples: [
      { title: 'Infraestrutura como Código', description: 'Versione sua configuração de sistema no Git.' },
      { title: 'Dev Environment', description: 'Ambientes de desenvolvimento perfeitamente replicáveis.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 50 GB Disco',
    difficulty: 'Difícil',
    targetAudience: 'Sysadmins Modernos e Desenvolvedores',
    subcategories: ['Declarativo', 'IaC', 'Moderno'],
    repoUrl: 'https://github.com/NixOS/nixpkgs',
    downloadUrl: 'https://nixos.org/download.html',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 70, personalUse: 90, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Média', efficiency: 'Alta (Gestão)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso SSH declarativo.', script: 'ssh user@<nixos-ip>' }
    },
    commands: [
      { title: 'Aplicar Configuração', command: 'sudo nixos-rebuild switch', description: 'Aplica as mudanças feitas no configuration.nix.' },
      { title: 'Coleta de Lixo', command: 'nix-collect-garbage -d', description: 'Remove versões antigas e libera espaço em disco.' },
      { title: 'Procurar Pacote', command: 'nix-env -qaP <termo>', description: 'Busca pacotes no repositório Nix.' }
    ],
    installationSteps: [
      { title: 'Boot ISO', description: 'Inicie o sistema via pendrive.' },
      { title: 'Editar Config', description: 'Edite o arquivo `/etc/nixos/configuration.nix` com suas preferências.' },
      { title: 'Instalar', description: 'Execute `nixos-install` para provisionar o sistema conforme o arquivo.' }
    ]
  }
];

export const DISTRO_PLATFORMS: Platform[] = attachDistroMedia(
  [...BASE_DISTRO_PLATFORMS, ...EXTRA_DISTRO_PLATFORMS].map((p, index) => ({
    ...p,
    position: index + 1,
  }))
);
