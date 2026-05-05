import { Platform } from './types';

export const VIRTUALIZATION_PLATFORMS: Platform[] = [
  {
    id: 'proxmox',
    position: 1,
    name: 'Proxmox Virtual Environment (VE)',
    focus: 'A opção mais popular para homelabs. Baseado em Debian, KVM e LXC.',
    advantages: [
      { tag: 'Backup integrado', explanation: 'Possui ferramentas nativas para backup de máquinas virtuais e containers.' },
      { tag: 'Replicação', explanation: 'Suporte a replicação de dados entre nós para alta disponibilidade.' },
      { tag: 'Clusters', explanation: 'Fácil criação e gerenciamento de clusters de servidores.' }
    ],
    examples: 'Homelabs, Servidores de Produção, Cluster de Alta Disponibilidade',
    detailedExamples: [
      { title: 'Homelab Centralizado', description: 'Gerencie todas as suas VMs e containers em uma única interface web baseada em Debian.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 32 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / 100 GB+ SSD',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers e SysAdmins',
    subcategories: ['Virtualização', 'Bare-metal', 'Hypervisor'],
    repoUrl: 'https://git.proxmox.com/',
    downloadUrl: 'https://www.proxmox.com/en/downloads',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 40, personalUse: 100, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'Acesso via SFTP para gestão de ISOs e templates.' },
      cli: { description: 'Gerenciamento via SSH ou console Proxmox.', script: 'ssh root@<proxmox-ip>' }
    },
    commands: [
      { title: 'Verificar status do PVE', description: 'Checa o status do serviço principal', command: 'systemctl status pve-cluster' },
      { title: 'Listar VMs', description: 'Lista todas as máquinas virtuais', command: 'qm list' },
      { title: 'Listar Containers', description: 'Lista todos os containers LXC', command: 'pct list' }
    ],
    installationSteps: [
      { title: 'Download ISO', description: 'Baixe a ISO oficial do Proxmox VE.' },
      { title: 'Criar Mídia', description: 'Grave a ISO em um pendrive usando BalenaEtcher ou Rufus.' },
      { title: 'Boot e Instalação', description: 'Inicie o servidor pelo pendrive e siga o instalador gráfico.' }
    ]
  },
  {
    id: 'xcp-ng',
    position: 2,
    name: 'XCP-ng',
    focus: 'Fork comunitário do Citrix Hypervisor baseado em Xen.',
    advantages: [
      { tag: 'Estabilidade extrema', explanation: 'Focado em ambientes que exigem alta confiabilidade e uptime.' },
      { tag: 'Alto desempenho', explanation: 'Excelente performance de rede e processamento.' },
      { tag: 'Xen Orchestra', explanation: 'Gerenciamento completo através de uma interface web poderosa.' }
    ],
    examples: 'Infraestrutura Crítica, Servidores de Alta Performance, Ambientes Enterprise',
    detailedExamples: [
      { title: 'Infraestrutura de Alto Desempenho', description: 'Ideal para quem precisa de estabilidade extrema e foco em performance de rede.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 32 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / 100 GB+ SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Empresas e SysAdmins avançados',
    subcategories: ['Virtualização', 'Bare-metal', 'Hypervisor'],
    repoUrl: 'https://github.com/xcp-ng/xcp',
    downloadUrl: 'https://xcp-ng.org/download',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 30, personalUse: 70, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'Transferência de arquivos via SFTP.' },
      cli: { description: 'Gerenciamento via xe CLI ou SSH.', script: 'ssh root@<xcp-ng-ip>' }
    },
    commands: [
      { title: 'Listar Hosts', description: 'Lista os hosts no pool', command: 'xe host-list' },
      { title: 'Verificar VMs', description: 'Lista todas as VMs rodando', command: 'xe vm-list' }
    ],
    installationSteps: [
      { title: 'Download ISO', description: 'Baixe a ISO do XCP-ng.' },
      { title: 'Instalação', description: 'Siga o assistente de instalação no servidor físico.' },
      { title: 'Xen Orchestra', description: 'Instale o Xen Orchestra para gerenciamento web.' }
    ]
  },
  {
    id: 'kvm',
    position: 3,
    name: 'KVM (Kernel-based Virtual Machine)',
    focus: 'O padrão "de facto" do Linux. Transforma o Kernel em um hipervisor.',
    advantages: [
      { tag: 'Performance nativa', explanation: 'Acesso direto ao hardware para máxima eficiência.' },
      { tag: 'Compatibilidade', explanation: 'Altíssima compatibilidade com diversos tipos de hardware.' },
      { tag: 'Ferramentas Visuais', explanation: 'Pode ser gerenciado via Cockpit ou Virt-Manager.' }
    ],
    examples: 'Nuvens Públicas, Servidores Linux, Virtualização de Baixo Nível',
    detailedExamples: [
      { title: 'Virtualização Nativa Linux', description: 'Transforme seu servidor Linux em um hipervisor robusto com performance nativa.' }
    ],
    hardwareMin: '2 GB / 1 núcleo / 20 GB',
    hardwareRec: '8 GB+ / 2+ núcleos / 50 GB+ SSD',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores e SysAdmins Linux',
    subcategories: ['Virtualização', 'Bare-metal', 'Kernel'],
    repoUrl: 'https://git.kernel.org/pub/scm/virt/kvm/kvm.git',
    downloadUrl: 'https://www.linux-kvm.org/',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 80, personalUse: 60, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Nativa', efficiency: 'Nativa' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Acesso direto ao host Linux via SSH.', script: 'ssh user@<kvm-host-ip>' }
    },
    commands: [
      { title: 'Verificar KVM', command: 'lsmod | grep kvm', description: 'Verifica se os módulos KVM estão carregados.' },
      { title: 'Listar VMs', command: 'virsh list --all', description: 'Lista todas as máquinas virtuais gerenciadas via libvirt.' },
      { title: 'Instalar VM', command: 'virt-install --name=vm1 --ram=2048 --vcpus=2 --disk path=/var/lib/libvirt/images/vm1.qcow2,size=20 --os-variant=ubuntu22.04 --cdrom=/path/to/iso', description: 'Cria uma nova VM via linha de comando.' }
    ],
    installationSteps: [
      { title: 'Verificar suporte', description: 'Execute `egrep -c "(vmx|svm)" /proc/cpuinfo` para garantir que o hardware suporta virtualização.' },
      { title: 'Instalar pacotes', description: 'No Ubuntu/Debian: `sudo apt install qemu-kvm libvirt-daemon-system libvirt-clients bridge-utils virtinst virt-manager`.' },
      { title: 'Habilitar serviço', description: '`sudo systemctl enable --now libvirtd`.' },
      { title: 'Permissões', description: 'Adicione seu usuário ao grupo libvirt: `sudo usermod -aG libvirt $USER`.' }
    ]
  },
  {
    id: 'ganeti',
    position: 4,
    name: 'Ganeti (Google)',
    focus: 'Gerenciador de cluster de VMs baseado em KVM/Xen, focado em automação.',
    advantages: [
      { tag: 'Alta Disponibilidade', explanation: 'Suporte nativo a DRBD para replicação de disco em tempo real.' },
      { tag: 'Escalabilidade', explanation: 'Projetado para gerenciar milhares de VMs de forma eficiente.' },
      { tag: 'Open Source', explanation: 'Desenvolvido originalmente pelo Google e mantido pela comunidade.' }
    ],
    examples: 'Clusters de Grande Porte, Infraestrutura de Nuvem Privada, Ambientes de Pesquisa',
    detailedExamples: [
      { title: 'Cluster de Nuvem Privada', description: 'Ideal para empresas que precisam de uma solução robusta e escalável para gerenciar suas VMs.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / 200 GB+ SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Infraestrutura e SREs',
    subcategories: ['Virtualização', 'Cluster', 'Automação'],
    repoUrl: 'https://github.com/ganeti/ganeti',
    downloadUrl: 'https://www.ganeti.org/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 70, personalUse: 20, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (Cluster)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via gnt-commands no nó mestre.', script: 'gnt-instance add -t drbd -o debian-bullseye -s 20G vm1' }
    },
    commands: [
      { title: 'Verificar Cluster', command: 'gnt-cluster verify', description: 'Verifica a integridade e configuração do cluster Ganeti.' },
      { title: 'Listar Instâncias', command: 'gnt-instance list', description: 'Lista todas as instâncias de VM no cluster.' },
      { title: 'Mover Instância', command: 'gnt-instance migrate vm1', description: 'Migra uma instância de VM para outro nó de forma transparente.' }
    ],
    installationSteps: [
      { title: 'Preparar Nós', description: 'Instale o Debian ou Ubuntu em todos os nós do cluster.' },
      { title: 'Instalar Ganeti', description: 'Instale os pacotes do Ganeti e dependências (KVM, DRBD).' },
      { title: 'Inicializar Cluster', description: 'Execute `gnt-cluster init` no primeiro nó para criar o cluster.' }
    ]
  },
  {
    id: 'incus',
    position: 5,
    name: 'Incus (LXD Fork)',
    focus: 'O sucessor comunitário do LXD. Focado em containers de sistema e VMs.',
    advantages: [
      { tag: 'Containers de Sistema', explanation: 'Oferece a experiência de uma VM com a leveza de um container.' },
      { tag: 'Interface Simples', explanation: 'CLI intuitiva e poderosa para gerenciar recursos.' },
      { tag: 'Segurança', explanation: 'Isolamento robusto e suporte a containers não privilegiados.' }
    ],
    examples: 'Desenvolvimento Local, Servidores de Aplicação, Microserviços',
    detailedExamples: [
      { title: 'Ambiente de Desenvolvimento', description: 'Crie ambientes isolados e leves para seus projetos de desenvolvimento.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '4 GB / 2 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores e Administradores de Sistemas',
    subcategories: ['Containers', 'Virtualização', 'LXD'],
    repoUrl: 'https://github.com/lxc/incus',
    downloadUrl: 'https://linuxcontainers.org/incus/',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 50, personalUse: 95, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via incus CLI.', script: 'incus launch images:ubuntu/22.04 my-container' }
    },
    commands: [
      { title: 'Listar Containers', command: 'incus list', description: 'Lista todos os containers e VMs gerenciados pelo Incus.' },
      { title: 'Criar Container', command: 'incus launch images:debian/12 my-debian', description: 'Cria e inicia um novo container Debian.' },
      { title: 'Executar Comando', command: 'incus exec my-container -- bash', description: 'Acessa o shell de um container em execução.' }
    ],
    installationSteps: [
      { title: 'Instalar Incus', description: 'Siga as instruções de instalação para sua distribuição Linux.' },
      { title: 'Inicializar', description: 'Execute `incus admin init` para configurar o armazenamento e rede.' },
      { title: 'Lançar Imagem', description: 'Use `incus launch` para criar sua primeira instância.' }
    ]
  },
  {
    id: 'openstack',
    position: 6,
    name: 'OpenStack',
    focus: 'O sistema operacional para nuvens. Gerencia grandes pools de computação, armazenamento e rede.',
    advantages: [
      { tag: 'Nuvem Completa', explanation: 'Oferece todos os componentes necessários para construir uma nuvem pública ou privada.' },
      { tag: 'Modularidade', explanation: 'Arquitetura baseada em serviços que podem ser escalados independentemente.' },
      { tag: 'Padrão de Mercado', explanation: 'Amplamente utilizado por grandes provedores de serviços e empresas.' }
    ],
    examples: 'Nuvens Públicas, Nuvens Privadas Corporativas, Telecomunicações',
    detailedExamples: [
      { title: 'Provedor de Nuvem Privada', description: 'Construa sua própria infraestrutura de nuvem com autoatendimento para seus usuários.' }
    ],
    hardwareMin: '16 GB / 4 núcleos / 100 GB (Single Node)',
    hardwareRec: '128 GB+ / 16+ núcleos / TBs de SSD (Multi Node)',
    difficulty: 'Muito Difícil',
    targetAudience: 'Arquitetos de Nuvem e Engenheiros de Infraestrutura',
    subcategories: ['Cloud', 'Virtualização', 'IaaS'],
    repoUrl: 'https://github.com/openstack',
    downloadUrl: 'https://www.openstack.org/software/',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 80, personalUse: 10, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Variável', efficiency: 'Escalável' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via OpenStack CLI ou Dashboard (Horizon).', script: 'openstack server create --flavor m1.small --image ubuntu22.04 my-server' }
    },
    commands: [
      { title: 'Listar Instâncias', command: 'openstack server list', description: 'Lista todas as instâncias de VM na nuvem OpenStack.' },
      { title: 'Listar Imagens', command: 'openstack image list', description: 'Lista as imagens de disco disponíveis para criar instâncias.' },
      { title: 'Verificar Serviços', command: 'openstack service list', description: 'Mostra o status de todos os serviços do OpenStack.' }
    ],
    installationSteps: [
      { title: 'Escolher Distribuição', description: 'Use o DevStack para testes ou Kolla-Ansible para produção.' },
      { title: 'Configurar Rede', description: 'Defina as redes públicas e privadas para o cluster.' },
      { title: 'Provisionar Nós', description: 'Instale e configure os serviços em cada nó (Compute, Storage, Network).' }
    ]
  },
  {
    id: 'firecracker',
    position: 7,
    name: 'Firecracker (AWS)',
    focus: 'MicroVMs ultra-rápidas e seguras para workloads serverless.',
    advantages: [
      { tag: 'Velocidade de Boot', explanation: 'Inicia microVMs em menos de 125 milissegundos.' },
      { tag: 'Baixo Consumo', explanation: 'Consome apenas 5MB de RAM por instância.' },
      { tag: 'Segurança', explanation: 'Isolamento forte baseado em KVM para funções serverless.' }
    ],
    examples: 'AWS Lambda, Fargate, Serverless Computing, Edge Computing',
    detailedExamples: [
      { title: 'Plataforma Serverless', description: 'Ideal para rodar milhares de funções efêmeras com isolamento total e baixo overhead.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 1 GB',
    hardwareRec: '4 GB / 2 núcleos / 10 GB SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Sistemas e Desenvolvedores Cloud',
    subcategories: ['MicroVM', 'Serverless', 'Segurança'],
    repoUrl: 'https://github.com/firecracker-microvm/firecracker',
    downloadUrl: 'https://firecracker-microvm.github.io/',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 60, personalUse: 30, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via API REST local.', script: 'curl --unix-socket /tmp/firecracker.socket -X PUT ...' }
    },
    commands: [
      { title: 'Iniciar Firecracker', command: './firecracker --api-sock /tmp/firecracker.socket', description: 'Inicia o processo do Firecracker ouvindo em um socket Unix.' },
      { title: 'Configurar Kernel', command: 'curl --unix-socket /tmp/firecracker.socket -X PUT "http://localhost/boot-source" -d \'{"kernel_image_path": "vmlinux"}\'', description: 'Define o kernel para a microVM via API.' }
    ],
    installationSteps: [
      { title: 'Download Binário', description: 'Baixe o binário do Firecracker para sua arquitetura.' },
      { title: 'Preparar Kernel', description: 'Compile ou baixe um kernel Linux compatível com Firecracker.' },
      { title: 'Criar Rootfs', description: 'Prepare um sistema de arquivos raiz (rootfs) para a microVM.' }
    ]
  },
  {
    id: 'qemu',
    position: 8,
    name: 'QEMU',
    focus: 'Emulador e virtualizador genérico e de código aberto.',
    advantages: [
      { tag: 'Emulação Total', explanation: 'Pode emular diversas arquiteturas de hardware (ARM, MIPS, PPC, etc.).' },
      { tag: 'Flexibilidade', explanation: 'Suporta uma vasta gama de dispositivos e formatos de disco.' },
      { tag: 'Integração KVM', explanation: 'Usa KVM para atingir performance nativa em arquiteturas compatíveis.' }
    ],
    examples: 'Desenvolvimento Cross-Platform, Testes de SO, Emulação de Hardware Antigo',
    detailedExamples: [
      { title: 'Emulação de Arquitetura', description: 'Desenvolva e teste software para ARM ou RISC-V no seu PC x86.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB',
    hardwareRec: '4 GB / 2 núcleos / 20 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores e Pesquisadores',
    subcategories: ['Emulação', 'Virtualização', 'Cross-platform'],
    repoUrl: 'https://gitlab.com/qemu-project/qemu',
    downloadUrl: 'https://www.qemu.org/download/',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 100, personalUse: 70, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Variável', efficiency: 'Alta (com KVM)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      cli: { description: 'Gerenciamento via linha de comando.', script: 'qemu-system-x86_64 -hda debian.qcow2 -m 2048' }
    },
    commands: [
      { title: 'Criar Disco', command: 'qemu-img create -f qcow2 mydisk.qcow2 20G', description: 'Cria um novo arquivo de imagem de disco no formato QCOW2.' },
      { title: 'Iniciar VM', command: 'qemu-system-x86_64 -enable-kvm -m 4G -cdrom iso-image.iso', description: 'Inicia uma VM x86_64 com aceleração KVM habilitada.' }
    ],
    installationSteps: [
      { title: 'Instalar QEMU', description: 'Use o gerenciador de pacotes da sua distro (ex: `apt install qemu-system`).' },
      { title: 'Preparar Imagem', description: 'Crie um disco virtual ou use uma ISO de instalação.' },
      { title: 'Executar', description: 'Inicie o QEMU com os parâmetros desejados para sua VM.' }
    ]
  },
  {
    id: 'docker-traefik-stack',
    position: 9,
    name: 'Docker + Traefik + Portainer',
    focus: 'Orquestração e Proxy Reverso Moderno',
    advantages: [
      { tag: 'Traefik', explanation: 'Proxy reverso moderno que configura SSL (Let\'s Encrypt) automaticamente para todos os seus apps.' },
      { tag: 'Portainer', explanation: 'Interface visual poderosa para gerenciar containers, imagens e volumes sem tocar no terminal.' },
      { tag: 'Auto-Discovery', explanation: 'O Traefik detecta novos containers e cria as rotas de rede automaticamente.' }
    ],
    examples: 'Hospedagem de múltiplos sites em um VPS, Gestão visual de containers, Automação de certificados SSL',
    detailedExamples: [
      { title: 'Servidor de Apps Pessoal', description: 'Rode WordPress, Nextcloud e Ghost no mesmo servidor, cada um com seu domínio .com e SSL automático.' }
    ],
    hardwareMin: '2GB RAM / 2 núcleos CPU / 20GB Disco',
    hardwareRec: '4GB RAM / 4 núcleos CPU / 40GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers e Desenvolvedores Web',
    subcategories: ['Orquestração', 'Proxy', 'DevOps'],
    repoUrl: 'https://github.com/traefik/traefik',
    downloadUrl: 'https://portainer.io/install',
    zipUrl: 'https://github.com/traefik/traefik/archive/refs/heads/master.zip',
    installCommand: 'docker run -d -p 9000:9000 --name portainer --restart=always -v /var/run/docker.sock:/var/run/docker.sock -v portainer_data:/data portainer/portainer-ce',
    commands: [
      { title: 'Instalar Portainer', description: 'Inicia o painel visual', command: 'docker run -d -p 9000:9000 --name portainer -v /var/run/docker.sock:/var/run/docker.sock portainer/portainer-ce' },
      { title: 'Verificar Traefik', description: 'Checa logs do proxy', command: 'docker logs traefik -f' },
      { title: 'Limpar Docker', description: 'Remove containers/imagens inúteis', command: 'docker system prune -a --volumes' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'Base para toda a stack.', command: 'curl -sSL https://get.docker.com | sh' },
      { title: 'Configurar Rede', description: 'Crie uma rede externa para o Traefik.', command: 'docker network create traefik-public' },
      { title: 'Deploy Traefik', description: 'Use um compose para o proxy com seus dados de e-mail para o SSL.' },
      { title: 'Deploy Portainer', description: 'Adicione a interface de gestão.' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 100, edgeComputing: 70 }
  },
  {
    id: 'k3s-stack',
    position: 10,
    name: 'K3s (Lightweight Kubernetes)',
    focus: 'Orquestração de Containers de Nível Enterprise para Homelab',
    advantages: [
      { tag: 'Leveza', explanation: 'Consome menos de 512MB de RAM, ideal para Raspberry Pi e VPS pequenos.' },
      { tag: 'Tudo-em-Um', explanation: 'Vem com Traefik, Helm e Local Storage prontos para uso.' },
      { tag: 'Alta Disponibilidade', explanation: 'Fácil de configurar em cluster para que seus apps nunca fiquem offline.' }
    ],
    examples: 'Cluster de Homelab, Hosting de Microserviços, Ambiente de Testes K8s',
    detailedExamples: [
      { title: 'Cluster de Raspberry Pi', description: 'Transforme 3 ou mais Raspberry Pis em um supercomputador de containers com gestão centralizada.' }
    ],
    hardwareMin: '1GB RAM / 1 núcleo CPU / 10GB Disco',
    hardwareRec: '4GB RAM / 2 núcleos CPU / 20GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'DevOps e Entusiastas de Cloud-Native',
    subcategories: ['Kubernetes', 'Orquestração', 'Enterprise'],
    repoUrl: 'https://github.com/k3s-io/k3s',
    downloadUrl: 'https://k3s.io/',
    zipUrl: 'https://github.com/k3s-io/k3s/archive/refs/heads/master.zip',
    installCommand: 'curl -sfL https://get.k3s.io | sh -',
    commands: [
      { title: 'Instalar K3s', description: 'Instalação rápida', command: 'curl -sfL https://get.k3s.io | sh -' },
      { title: 'Verificar Nós', description: 'Lista servidores no cluster', command: 'kubectl get nodes' },
      { title: 'Verificar Pods', description: 'Lista apps rodando', command: 'kubectl get pods -A' }
    ],
    installationSteps: [
      { title: 'Executar Script', description: 'Instala o K3s como serviço.', command: 'curl -sfL https://get.k3s.io | sh -' },
      { title: 'Aguardar Inicialização', description: 'O K3s configura o kubeconfig automaticamente.' },
      { title: 'Testar Acesso', description: 'Verifique se o cluster está pronto.', command: 'sudo k3s kubectl get node' }
    ],
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: false, cli: true },
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 70, personalUse: 80, edgeComputing: 100 }
  }
];
