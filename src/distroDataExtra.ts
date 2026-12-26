import { Platform } from './types';

export const EXTRA_DISTRO_PLATFORMS: Platform[] = [
  {
    id: 'bottlerocket',
    position: 15,
    name: 'Bottlerocket OS (AWS)',
    focus: 'SO Linux minimalista e imutável desenvolvido pela AWS exclusivamente para executar containers (EKS, ECS e Kubernetes).',
    advantages: [
      { tag: 'Zero SSH por padrão', explanation: 'Superfície de ataque mínima sem shell ou gerenciador de pacotes tradicional.' },
      { tag: 'API & Admin Container', explanation: 'Configuração via API TOML e manutenção por container administrativo isolado.' },
      { tag: 'Updates atômicos', explanation: 'Atualizações baseadas em imagem com rollback seguro entre partições.' }
    ],
    examples: 'Nós worker EKS/ECS, Clusters Kubernetes endurecidos em cloud ou bare-metal',
    detailedExamples: [
      { title: 'Nó Kubernetes Seguro', description: 'Implantação padronizada de nós worker sem configuração manual via SSH.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros Cloud e Equipes DevSecOps',
    subcategories: ['Kubernetes', 'Imutável', 'Segurança'],
    repoUrl: 'https://github.com/bottlerocket-os/bottlerocket',
    downloadUrl: 'https://github.com/bottlerocket-os/bottlerocket#installation',
    implementationGuide: 'Disponível via AMIs oficiais AWS, imagens VMware/bare-metal e código-fonte aberto no GitHub.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 40, personalUse: 25, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Checar settings via API', command: 'apiclient get settings.kubernetes', description: 'Inspeciona configurações ativas dentro do admin container.' },
      { title: 'Status de updates', command: 'apiclient update check', description: 'Verifica disponibilidade de nova imagem atômica.' }
    ],
    installationSteps: [
      { title: 'Escolher imagem', description: 'Selecione a variante (aws-k8s / vmware-k8s / metal-k8s) conforme guia oficial.' },
      { title: 'Injetar TOML', description: 'Forneça user-data TOML declarando cluster endpoint e certificados.' },
      { title: 'Gerenciar via API', description: 'Use apiclient ou control container para diagnósticos sem SSH permanente.' }
    ]
  },
  {
    id: 'kairos',
    position: 16,
    name: 'Kairos (Immutable Edge)',
    focus: 'Meta-distribuição cloud-native que transforma Ubuntu, Rocky, Alpine ou openSUSE em um SO imutável para Edge/Kubernetes.',
    advantages: [
      { tag: 'Bring Your Own Distro', explanation: 'Escolha a base Linux familiar (Ubuntu, Debian, Rocky, Alpine) com imutabilidade.' },
      { tag: 'Mesh P2P & K3s', explanation: 'Provisionamento automático de clusters edge distribuídos via rede P2P/GitOps.' },
      { tag: 'Upgrades OCI', explanation: 'Todo o sistema operacional é empacotado e atualizado como imagem de container.' }
    ],
    examples: 'Clusters Kubernetes em edge, IoT industrial, Frotas remotas de servidores',
    detailedExamples: [
      { title: 'Cluster Edge Auto-gerenciado', description: 'Adicione novos nós com ISO genérica e bootstrap automático via cloud-config.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4 GB+ RAM / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros de Plataforma e Arquitetos Edge',
    subcategories: ['Imutável', 'Kubernetes', 'Edge'],
    repoUrl: 'https://github.com/kairos-io/kairos',
    downloadUrl: 'https://github.com/kairos-io/kairos/releases',
    implementationGuide: 'Baixe ISOs prontas ou construa sua própria imagem imutável a partir de um Containerfile.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 70, personalUse: 65, edgeComputing: 98 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Atualizar SO via OCI', command: 'sudo kairos-agent upgrade --image <repo/tag>', description: 'Executa upgrade atômico usando imagem de container.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Release', description: 'Obtenha a ISO do sabor desejado em github.com/kairos-io/kairos/releases.' },
      { title: 'Configurar cloud-config', description: 'Defina usuários, rede e parâmetros K3s/k0s.' },
      { title: 'Instalar em disco', description: 'Execute kairos-agent install e reinicie no modo imutável.' }
    ]
  },
  {
    id: 'opensuse-microos',
    position: 17,
    name: 'openSUSE MicroOS',
    focus: 'Sistema operacional transacional com raiz Btrfs somente-leitura, snapshots automáticos e rollback para hosts de containers.',
    advantages: [
      { tag: 'Transactional Updates', explanation: 'Pacotes são aplicados em novo snapshot Btrfs e ativados no próximo reboot.' },
      { tag: 'Rollback automático', explanation: 'Falhas em atualização revertem facilmente para snapshot funcional.' },
      { tag: 'Combustion & Ignition', explanation: 'Provisionamento automatizado ideal para frotas bare-metal e VMs.' }
    ],
    examples: 'Hosts Podman/Docker auto-gerenciáveis, Nós de cluster Kubernetes, Appliances leves',
    detailedExamples: [
      { title: 'Container Host Imutável', description: 'Mantenha containers isolados em host auto-atualizável com Btrfs.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 40 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins Linux e Engenheiros DevOps',
    subcategories: ['Imutável', 'Containers', 'Cloud-Native'],
    repoUrl: 'https://github.com/openSUSE/MicroOS-tools',
    downloadUrl: 'https://get.opensuse.org/microos/',
    implementationGuide: 'Oferece ISOs x86_64/ARM64 e imagens de VM pré-configuradas para Podman e K3s.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 60, personalUse: 82, edgeComputing: 88 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualização transacional', command: 'sudo transactional-update dup', description: 'Atualiza o SO em novo snapshot Btrfs.' },
      { title: 'Reverter snapshot', command: 'sudo transactional-update rollback', description: 'Retorna ao snapshot anterior estável.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO MicroOS', description: 'Acesse get.opensuse.org/microos/ e escolha a função (Container Host).' },
      { title: 'Boot e instalação', description: 'Configure Combustion/Ignition ou use o instalador padrão.' },
      { title: 'Subir containers', description: 'Use Podman Quadlets ou Cockpit para gerenciar serviços.' }
    ]
  },
  {
    id: 'photon-os',
    position: 18,
    name: 'VMware Photon OS',
    focus: 'Host Linux minimalista de código aberto otimizado pela VMware/Broadcom para rodar containers em ESXi, vSphere e clouds.',
    advantages: [
      { tag: 'Kernel otimizado', explanation: 'Ajustado para altíssimo desempenho em hipervisores VMware e boot veloz.' },
      { tag: 'Ultra-enxuto', explanation: 'Gerenciador tdnf em C leve com pegada mínima de memória e disco.' },
      { tag: 'Hardened defaults', explanation: 'Configurado com foco em segurança para appliances virtuais.' }
    ],
    examples: 'VMs leves para Docker em ESXi/vSphere, Appliances corporativos, Edge VMs',
    detailedExamples: [
      { title: 'Template Docker para ESXi', description: 'Use OVA oficial pronto para subir dezenas de hosts Docker em segundos.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '2 GB+ RAM / 2 núcleos / 20 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Admins VMware e Operadores de Containers',
    subcategories: ['Containers', 'Minimalista', 'Enterprise'],
    repoUrl: 'https://github.com/vmware/photon',
    downloadUrl: 'https://github.com/vmware/photon/wiki/Downloading-Photon-OS',
    implementationGuide: 'Disponível como OVA, ISO, VHD e imagens cloud (AWS, Azure, GCP) diretamente pela documentação oficial.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 35, personalUse: 65, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar pacote', command: 'tdnf install -y docker', description: 'Usa o gerenciador tdnf ultraleve.' },
      { title: 'Atualizar sistema', command: 'tdnf update -y', description: 'Aplica correções e pacotes recentes.' }
    ],
    installationSteps: [
      { title: 'Baixar OVA ou ISO', description: 'Siga o guia oficial github.com/vmware/photon/wiki/Downloading-Photon-OS.' },
      { title: 'Importar no hipervisor', description: 'Implante o OVA diretamente no ESXi, Workstation ou converta para KVM.' },
      { title: 'Ativar Docker', description: 'Execute systemctl enable --now docker.' }
    ]
  },
  {
    id: 'azure-linux',
    position: 19,
    name: 'Azure Linux (Microsoft)',
    focus: 'Distribuição Linux corporativa da Microsoft (ex-CBL-Mariner) criada para hospedar containers, AKS e serviços cloud/edge.',
    advantages: [
      { tag: 'Supply chain segura', explanation: 'Pacotes compilados e assinados sob rigoroso controle interno da Microsoft.' },
      { tag: 'Pequeno e veloz', explanation: 'Minimalista, voltado a menor área de ataque e inicialização rápida.' },
      { tag: 'Foco Kubernetes', explanation: 'Sistema host oficial otimizado para clusters AKS e Azure Local.' }
    ],
    examples: 'Clusters AKS/Azure Local, Imagens base de containers seguras, Laboratórios RPM',
    detailedExamples: [
      { title: 'Host AKS & Edge', description: 'Execute cargas containerizadas em nuvem ou borda com kernel curado pela Microsoft.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 10 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 32 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros Cloud Azure e DevSecOps',
    subcategories: ['Cloud-Native', 'Containers', 'Segurança'],
    repoUrl: 'https://github.com/microsoft/azurelinux',
    downloadUrl: 'https://github.com/microsoft/azurelinux',
    implementationGuide: 'Código aberto no GitHub com instruções para gerar ou baixar ISOs oficiais e usar em AKS.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 50, personalUse: 35, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar pacote', command: 'sudo tdnf install <pacote>', description: 'Usa o gerenciador RPM tdnf.' }
    ],
    installationSteps: [
      { title: 'Obter ISO/Docs', description: 'Acesse github.com/microsoft/azurelinux ou aka.ms/azurelinux.' },
      { title: 'Provisionar host', description: 'Instale via ISO em VM/bare-metal ou selecione como OS SKU no AKS.' }
    ]
  },
  {
    id: 'ubuntu-core',
    position: 20,
    name: 'Ubuntu Core',
    focus: 'Edição totalmente imutável e transacional do Ubuntu baseada em Snaps para IoT, robótica e appliances edge.',
    advantages: [
      { tag: 'OTA atômico', explanation: 'Atualizações contínuas de kernel, base e apps com rollback garantido.' },
      { tag: 'Segurança TPM', explanation: 'Suporte a Secure Boot e criptografia completa de disco via TPM.' },
      { tag: 'Confinamento estrito', explanation: 'Todos os componentes e aplicativos rodam isolados como Snaps.' }
    ],
    examples: 'Gateways IoT, Dispositivos edge autônomos, Raspberry Pi em campo',
    detailedExamples: [
      { title: 'Appliance Remoto Confiável', description: 'Mantenha dispositivos edge operando sem manutenção física com rollback automático.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '2 GB+ RAM / 2 núcleos / 16 GB Disco',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros IoT, Edge e Integradores',
    subcategories: ['Imutável', 'Edge', 'Segurança'],
    repoUrl: 'https://github.com/snapcore',
    downloadUrl: 'https://ubuntu.com/core',
    implementationGuide: 'Disponível para x86_64 e ARM64 (incluindo Raspberry Pi); requer conta Ubuntu One para SSH inicial.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 55, personalUse: 60, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Listar Snaps', command: 'snap list', description: 'Exibe base, kernel e aplicativos instalados.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem oficial', description: 'Acesse ubuntu.com/core para escolher imagem Raspberry Pi ou x86.' },
      { title: 'Gravar com Imager', description: 'Use Raspberry Pi Imager ou dd para gravar no SD/SSD.' },
      { title: 'Registrar dispositivo', description: 'Vincule chave SSH via console-conf usando Ubuntu One.' }
    ]
  },
  {
    id: 'garden-linux',
    position: 21,
    name: 'Garden Linux (SAP)',
    focus: 'Distribuição derivada do Debian criada pela SAP para fornecer nós Linux mínimos, endurecidos e reproduzíveis para Kubernetes.',
    advantages: [
      { tag: 'Base Debian enxuta', explanation: 'Mantém familiaridade Debian removendo pacotes desnecessários para cloud.' },
      { tag: 'Multi-cloud nativo', explanation: 'Imagens padronizadas para AWS, Azure, GCP, OpenStack e bare-metal.' },
      { tag: 'Builds reproduzíveis', explanation: 'Foco em testes automatizados e segurança de imagem.' }
    ],
    examples: 'Clusters Kubernetes multi-cloud, Ambientes SAP Gardener, Nós worker Debian hardened',
    detailedExamples: [
      { title: 'Worker Node Padronizado', description: 'Execute Kubernetes consistente em múltiplos provedores com uma só base Debian.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 10 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 32 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros Cloud e Administradores Kubernetes',
    subcategories: ['Imutável', 'Kubernetes', 'Cloud-Native'],
    repoUrl: 'https://github.com/gardenlinux/gardenlinux',
    downloadUrl: 'https://github.com/gardenlinux/gardenlinux/releases',
    implementationGuide: 'Releases e artefatos oficiais são publicados diretamente no GitHub do projeto.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 50, personalUse: 25, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Inspecionar versão', command: 'cat /etc/os-release', description: 'Confirma release e variante do Garden Linux.' }
    ],
    installationSteps: [
      { title: 'Baixar release', description: 'Consulte github.com/gardenlinux/gardenlinux/releases.' },
      { title: 'Implantar em cloud/VM', description: 'Suba a imagem RAW/QCOW2/OVA no seu ambiente Kubernetes.' }
    ]
  },
  {
    id: 'wolfi',
    position: 22,
    name: 'Wolfi OS (Chainguard)',
    focus: 'Un-distro Linux open-source orientada a containers com glibc, apk e reconstrução contínua focada em zero-CVE.',
    advantages: [
      { tag: 'Foco zero-CVE', explanation: 'Pacotes atualizados rapidamente com SBOM embutido e assinaturas.' },
      { tag: 'glibc + apk', explanation: 'Combina leveza do apk com compatibilidade superior da glibc.' },
      { tag: 'Melange & Apko', explanation: 'Pipeline declarativo para gerar imagens mínimas e seguras.' }
    ],
    examples: 'Imagens base de containers em produção, Supply chain DevSecOps',
    detailedExamples: [
      { title: 'Container Hardened', description: 'Substitua imagens Debian/Ubuntu inchadas por imagens mínimas baseadas em Wolfi.' }
    ],
    hardwareMin: '128 MB RAM (container) / Qualquer host OCI',
    hardwareRec: '512 MB+ RAM / Docker ou Kubernetes',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros DevSecOps e Desenvolvedores Cloud-Native',
    subcategories: ['Minimalista', 'Containers', 'Segurança'],
    repoUrl: 'https://github.com/wolfi-dev/os',
    downloadUrl: 'https://github.com/wolfi-dev/os',
    implementationGuide: 'Utilizado principalmente como imagem base OCI (`cgr.dev/chainguard/wolfi-base`) e pacotes apk.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 65, personalUse: 55, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Rodar container Wolfi', command: 'docker run -it --rm cgr.dev/chainguard/wolfi-base sh', description: 'Inicia shell mínimo baseado em Wolfi.' }
    ],
    installationSteps: [
      { title: 'Usar em Dockerfile', description: 'Defina FROM cgr.dev/chainguard/wolfi-base no seu build OCI.' },
      { title: 'Adicionar pacotes', description: 'Use apk add para incluir apenas dependências necessárias.' }
    ]
  },
  {
    id: 'almalinux',
    position: 23,
    name: 'AlmaLinux OS',
    focus: 'Distribuição Linux empresarial ABI-compatível com RHEL mantida por fundação comunitária aberta e gratuita.',
    advantages: [
      { tag: 'ABI-compatível RHEL', explanation: 'Alternativa gratuita e aberta ao RHEL com ciclo de suporte de 10 anos.' },
      { tag: 'Comunidade aberta', explanation: 'Governança independente pela AlmaLinux OS Foundation.' },
      { tag: 'ELevate', explanation: 'Ferramenta nativa para migração in-place entre versões e clones RHEL.' }
    ],
    examples: 'Servidores corporativos, cPanel/Plesk, Bancos de dados, Hosts KVM',
    detailedExamples: [
      { title: 'Cluster Empresarial', description: 'Base estável para workloads corporativos e virtualização com libvirt/Cockpit.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 100 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins Corporativos e Provedores Web',
    subcategories: ['Enterprise', 'RHEL', 'Estável'],
    repoUrl: 'https://github.com/AlmaLinux',
    downloadUrl: 'https://almalinux.org/get-almalinux/',
    implementationGuide: 'ISOs oficiais para x86_64, ARM64, PPC64LE e s390x gratuitas e sem registro.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 50, personalUse: 55, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo dnf update -y', description: 'Aplica atualizações de segurança.' },
      { title: 'Instalar Cockpit', command: 'sudo dnf install cockpit cockpit-machines && sudo systemctl enable --now cockpit.socket', description: 'Ativa painel web KVM.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO', description: 'Acesse almalinux.org/get-almalinux/ e escolha Minimal ou DVD.' },
      { title: 'Instalar via Anaconda', description: 'Configure rede, particionamento LVM/XFS e usuário administrador.' }
    ]
  },
  {
    id: 'rhel',
    position: 24,
    name: 'Red Hat Enterprise Linux (RHEL)',
    focus: 'O padrão global de Linux corporativo com suporte comercial, certificações enterprise, SELinux e Image Mode (bootc).',
    advantages: [
      { tag: 'Certificação máxima', explanation: 'Suportado oficialmente por Oracle, SAP, NVIDIA, VMware e grandes ISVs.' },
      { tag: 'Developer Grátis', explanation: 'Assinatura individual gratuita permite até 16 sistemas para estudo e labs.' },
      { tag: 'Image Mode (bootc)', explanation: 'Gerencie o sistema inteiro como container OCI imutável.' }
    ],
    examples: 'Datacenters críticos, Bancos, Telecom, Ambientes certificados OpenShift/AI',
    detailedExamples: [
      { title: 'Homelab com RHEL Grátis', description: 'Use a licença Red Hat Developer Subscription em até 16 VMs ou servidores.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB+ RAM / 4+ núcleos / 100 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Empresas Enterprise e Sysadmins Certificados',
    subcategories: ['Enterprise', 'RHEL', 'Segurança'],
    repoUrl: 'https://github.com/redhat-developer',
    downloadUrl: 'https://developers.redhat.com/products/rhel/download',
    implementationGuide: 'Gratuito para desenvolvimento/labs via Red Hat Developer; produção requer assinatura comercial.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 50, personalUse: 50, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Registrar assinatura', command: 'sudo subscription-manager register --auto-attach', description: 'Ativa repositórios oficiais RHEL.' },
      { title: 'Atualizar pacotes', command: 'sudo dnf update -y', description: 'Mantém o sistema atualizado.' }
    ],
    installationSteps: [
      { title: 'Criar conta Developer', description: 'Registre-se gratuitamente em developers.redhat.com/products/rhel/download.' },
      { title: 'Baixar DVD/Boot ISO', description: 'Grave a mídia e siga o instalador.' },
      { title: 'Ativar repositórios', description: 'Execute subscription-manager register após o boot.' }
    ]
  },
  {
    id: 'centos-stream',
    position: 25,
    name: 'CentOS Stream',
    focus: 'Branch upstream contínua do Red Hat Enterprise Linux ideal para acompanhar e validar cargas antes das minor releases RHEL.',
    advantages: [
      { tag: 'Upstream RHEL', explanation: 'Recebe atualizações de kernel e pacotes antes do próximo RHEL.' },
      { tag: 'Base OpenStack/oVirt', explanation: 'Amplamente usado como base de SIGs Cloud e Virtualização.' },
      { tag: '100% gratuito', explanation: 'Sem restrições de registro para download ou uso.' }
    ],
    examples: 'Clusters OpenStack, Labs pré-RHEL, Servidores KVM/Podman',
    detailedExamples: [
      { title: 'Laboratório RHEL Upstream', description: 'Teste compatibilidade de aplicações e drivers para futuras versões RHEL.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Admins Linux, Desenvolvedores e SIGs Cloud',
    subcategories: ['Enterprise', 'RHEL', 'Cloud-Native'],
    repoUrl: 'https://gitlab.com/redhat/centos-stream',
    downloadUrl: 'https://www.centos.org/download/',
    implementationGuide: 'ISOs e imagens cloud disponíveis gratuitamente em centos.org/download/.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 70, personalUse: 60, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo dnf update -y', description: 'Aplica atualizações contínuas da stream.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO', description: 'Acesse centos.org/download/ e escolha x86_64 ou aarch64.' },
      { title: 'Instalar servidor', description: 'Selecione perfil Minimal Install ou Server.' }
    ]
  },
  {
    id: 'oracle-linux',
    position: 26,
    name: 'Oracle Linux (UEK)',
    focus: 'Distribuição corporativa gratuita derivada do RHEL com kernel próprio UEK (Unbreakable Enterprise Kernel), DTrace e suporte KVM.',
    advantages: [
      { tag: 'Kernel UEK gratuito', explanation: 'Otimizações avançadas de I/O, Btrfs, DTrace e virtualização KVM.' },
      { tag: 'Sem custo de download', explanation: 'ISOs e repositórios gratuitos; suporte comercial opcional.' },
      { tag: 'Parceria Oracle DB/OLVM', explanation: 'Plataforma nativa para Oracle Database e OLVM.' }
    ],
    examples: 'Servidores Oracle DB, Hosts KVM corporativos (OLVM), Bancos críticos',
    detailedExamples: [
      { title: 'Servidor UEK + KVM', description: 'Aproveite o kernel UEK para alta performance de armazenamento e virtualização.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB+ RAM / 4+ núcleos / 100 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'DBAs Oracle e Admins Enterprise',
    subcategories: ['Enterprise', 'RHEL', 'Hipervisor Base'],
    repoUrl: 'https://github.com/oracle/oracle-linux',
    downloadUrl: 'https://www.oracle.com/linux/downloads/',
    implementationGuide: 'ISOs completas e imagens cloud disponíveis gratuitamente em yum.oracle.com/oracle-linux-isos.html.',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 40, personalUse: 45, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Confirmar kernel UEK', command: 'uname -r', description: 'Exibe a versão do Unbreakable Enterprise Kernel em uso.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO gratuita', description: 'Acesse oracle.com/linux/downloads/.' },
      { title: 'Instalar com UEK', description: 'O kernel UEK é selecionado automaticamente após o boot.' }
    ]
  },
  {
    id: 'fedora-server',
    position: 27,
    name: 'Fedora Server',
    focus: 'Edição servidor moderna da Red Hat/Fedora com Cockpit pré-instalado, Podman, SELinux e suporte antecipado a kernels novos.',
    advantages: [
      { tag: 'Cockpit nativo', explanation: 'Painel web completo na porta 9090 para rede, storage e VMs KVM.' },
      { tag: 'Hardware novo', explanation: 'Excelente suporte a CPUs, NICs 2.5G/10G e GPUs recentes.' },
      { tag: 'Podman & Firewalld', explanation: 'Pilha moderna de segurança e containers sem daemon root.' }
    ],
    examples: 'Homelabs modernos, Servidores de arquivos/apps, Prototipagem RHEL',
    detailedExamples: [
      { title: 'Servidor Single-Node Moderno', description: 'Administre VMs KVM e containers Podman sem instalar ferramentas extras.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4–8 GB RAM / 4 núcleos / 50 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Admins Linux, Devs e Homelabbers',
    subcategories: ['Geral', 'Moderno', 'Hipervisor Base'],
    repoUrl: 'https://pagure.io/fedora-server',
    downloadUrl: 'https://fedoraproject.org/server/download',
    implementationGuide: 'Ciclo de lançamento semestral (~13 meses de suporte por versão); ideal para quem valoriza pacotes recentes.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 85, personalUse: 92, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Ativar Cockpit', command: 'sudo systemctl enable --now cockpit.socket', description: 'Disponibiliza painel web na porta 9090.' },
      { title: 'Instalar módulo KVM', command: 'sudo dnf install cockpit-machines libvirt qemu-kvm', description: 'Adiciona gestão visual de VMs.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Netinst/DVD', description: 'Acesse fedoraproject.org/server/download.' },
      { title: 'Instalar e acessar :9090', description: 'Conclua o instalador e gerencie o servidor pelo navegador.' }
    ]
  },
  {
    id: 'opensuse-leap',
    position: 28,
    name: 'openSUSE Leap',
    focus: 'Distribuição servidor comunitária alinhada ao SUSE Linux Enterprise com Btrfs, Snapper e administração via YaST.',
    advantages: [
      { tag: 'Btrfs + Snapper', explanation: 'Snapshots automáticos antes e depois de cada atualização zypper.' },
      { tag: 'YaST', explanation: 'Ferramenta clássica poderosa para configurar rede, KVM, firewall e storage.' },
      { tag: 'Base SUSE', explanation: 'Estabilidade corporativa alinhada ao ecossistema SLES.' }
    ],
    examples: 'Servidores empresariais SMB, Hosts KVM com rollback, Labs SUSE',
    detailedExamples: [
      { title: 'Servidor com Rollback Btrfs', description: 'Recupere o sistema em segundos caso uma atualização cause conflito.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4–8 GB RAM / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins Linux e Usuários SUSE',
    subcategories: ['Enterprise', 'Estável', 'Geral'],
    repoUrl: 'https://github.com/openSUSE',
    downloadUrl: 'https://get.opensuse.org/leap/',
    implementationGuide: 'Escolha o perfil "Server" durante o instalador YaST para instalação enxuta sem desktop.',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 55, personalUse: 75, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar via zypper', command: 'sudo zypper up', description: 'Atualiza pacotes com snapshot Snapper automático.' },
      { title: 'Listar snapshots', command: 'sudo snapper list', description: 'Mostra pontos de restauração Btrfs.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Leap', description: 'Acesse get.opensuse.org/leap/.' },
      { title: 'Selecionar perfil Server', description: 'Escolha Btrfs como filesystem raiz para habilitar Snapper.' }
    ]
  },
  {
    id: 'openeuler',
    position: 29,
    name: 'openEuler',
    focus: 'SO servidor empresarial open-source apoiado por ecossistema global com suporte forte a x86_64, ARM64, RISC-V e StratoVirt.',
    advantages: [
      { tag: 'Multi-arquitetura', explanation: 'Suporte maduro a x86_64, ARM64, RISC-V e aceleradores de IA.' },
      { tag: 'StratoVirt & iSulad', explanation: 'Ecossistema integrado de microVMs e containers ultraleves.' },
      { tag: 'Foco servidor/cloud', explanation: 'Otimizado para virtualização, HPC e workloads corporativos.' }
    ],
    examples: 'Clusters ARM64/x86, Hosts StratoVirt, Infraestrutura enterprise aberta',
    detailedExamples: [
      { title: 'Host de Virtualização openEuler', description: 'Combine openEuler com StratoVirt para microVMs e VMs padrão em Rust.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / 60 GB SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros Enterprise, Cloud e ARM/RISC-V',
    subcategories: ['Enterprise', 'Cloud-Native', 'Hipervisor Base'],
    repoUrl: 'https://gitee.com/openeuler',
    downloadUrl: 'https://www.openeuler.org/en/download/',
    implementationGuide: 'Releases LTS e ISOs disponíveis gratuitamente em openeuler.org/en/download/.',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 75, personalUse: 40, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo dnf update -y', description: 'Gerencia pacotes RPM no openEuler.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO LTS', description: 'Escolha x86_64 ou aarch64 em openeuler.org/en/download/.' },
      { title: 'Instalar perfil minimal', description: 'Use o instalador padrão e habilite SSH.' }
    ]
  },
  {
    id: 'void-linux',
    position: 30,
    name: 'Void Linux',
    focus: 'Distribuição independente minimalista com init runit (sem systemd), gerenciador XBPS veloz e opções glibc ou musl.',
    advantages: [
      { tag: 'runit & XBPS', explanation: 'Inicialização instantânea e gerenciamento de pacotes extremamente rápido.' },
      { tag: 'glibc ou musl', explanation: 'Escolha máxima compatibilidade ou pegada enxuta com musl libc.' },
      { tag: 'Independente', explanation: 'Estabilidade rolling cuidadosa sem herdar complexidades de terceiros.' }
    ],
    examples: 'Servidores enxutos sem systemd, Routers/labs customizados, Desktop dev minimalista',
    detailedExamples: [
      { title: 'Servidor runit Enxuto', description: 'Mantenha apenas os serviços necessários sob supervisão simples do runit.' }
    ],
    hardwareMin: '256 MB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '2 GB RAM / 2 núcleos / 20 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Entusiastas Linux e Sysadmins Avançados',
    subcategories: ['Minimalista', 'Rolling Release', 'Custom'],
    repoUrl: 'https://github.com/void-linux/void-packages',
    downloadUrl: 'https://voidlinux.org/download/',
    implementationGuide: 'ISOs base glibc e musl disponíveis para x86_64 e imagens rootfs para ARM.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 85, personalUse: 92, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo xbps-install -Su', description: 'Sincroniza e atualiza pacotes com XBPS.' },
      { title: 'Ativar serviço', command: 'sudo ln -s /etc/sv/<serv> /var/service/', description: 'Habilita daemon supervisionado pelo runit.' }
    ],
    installationSteps: [
      { title: 'Baixar base ISO', description: 'Acesse voidlinux.org/download/ (glibc ou musl).' },
      { title: 'Executar instalador', description: 'Rode sudo void-installer e configure disco, rede e bootloader.' }
    ]
  },
  {
    id: 'chimera-linux',
    position: 31,
    name: 'Chimera Linux',
    focus: 'Distribuição independente moderna combinando kernel Linux, userland BSD, toolchain LLVM/Clang, musl e init Dinit.',
    advantages: [
      { tag: 'Stack moderna', explanation: 'Compilada com LLVM/Clang, musl libc e gerenciador apk-tools.' },
      { tag: 'Userland BSD', explanation: 'Ferramentas enxutas e limpas oriundas do FreeBSD em vez de GNU.' },
      { tag: 'Dinit', explanation: 'Sistema de init moderno com gestão de dependências rápida.' }
    ],
    examples: 'Pesquisa de sistemas modernos, Labs minimalistas, Power users',
    detailedExamples: [
      { title: 'Servidor GNU-free', description: 'Explore um ambiente Linux contemporâneo sem systemd nem coreutils GNU.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 8 GB Disco',
    hardwareRec: '4 GB RAM / 2 núcleos / 20 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Entusiastas, Engenheiros de SO e Pesquisadores',
    subcategories: ['Minimalista', 'Moderno', 'Custom'],
    repoUrl: 'https://github.com/chimera-linux/cports',
    downloadUrl: 'https://chimera-linux.org/download/',
    implementationGuide: 'Projeto independente em evolução ativa; imagens live x86_64, aarch64, ppc64le e riscv64.',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 95, personalUse: 78, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar pacotes', command: 'doas apk upgrade', description: 'Gerencia pacotes via apk-tools.' },
      { title: 'Status de serviço', command: 'dinitctl list', description: 'Lista serviços ativos no Dinit.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO live', description: 'Acesse chimera-linux.org/download/.' },
      { title: 'Instalar com chimera-bootstrap', description: 'Particione discos e siga o guia oficial de bootstrap.' }
    ]
  },
  {
    id: 'gentoo',
    position: 32,
    name: 'Gentoo Linux',
    focus: 'Meta-distribuição clássica de controle extremo baseada em Portage, USE flags e agora também com pacotes binários (binhost).',
    advantages: [
      { tag: 'Controle absoluto', explanation: 'Compile cada pacote e kernel exatamente com as opções desejadas.' },
      { tag: 'Suporte a binhost', explanation: 'Reduz drasticamente tempo de instalação com pacotes pré-compilados oficiais.' },
      { tag: 'Hardened Gentoo', explanation: 'Perfil dedicado para segurança avançada em servidores.' }
    ],
    examples: 'Servidores hiper-otimizados, Pesquisa de kernel/toolchain, Appliances customizados',
    detailedExamples: [
      { title: 'Host KVM Otimizado', description: 'Compile kernel enxuto e QEMU sob medida para o hardware exato do servidor.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8 GB+ RAM / 4+ núcleos / 60 GB SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Power Users, Engenheiros de Sistemas e Entusiastas',
    subcategories: ['Custom', 'Performance', 'Rolling Release'],
    repoUrl: 'https://github.com/gentoo/gentoo',
    downloadUrl: 'https://www.gentoo.org/downloads/',
    implementationGuide: 'Recomenda-se utilizar o manual oficial (Gentoo Handbook) e avaliar pacotes binários para menor tempo de build.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 95, personalUse: 85, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Sincronizar árvore', command: 'sudo emerge --sync', description: 'Atualiza ebuilds do repositório Portage.' },
      { title: 'Atualizar sistema', command: 'sudo emerge -avuDN @world', description: 'Recompila ou baixa binários atualizados.' }
    ],
    installationSteps: [
      { title: 'Baixar Minimal ISO', description: 'Obtenha ISO e Stage3 em gentoo.org/downloads/.' },
      { title: 'Seguir Handbook', description: 'Extraia Stage3, configure make.conf, kernel e bootloader.' }
    ]
  },
  {
    id: 'opnsense',
    position: 41,
    name: 'OPNsense',
    focus: 'Firewall e roteador open-source baseado em FreeBSD com interface moderna, atualizações ágeis, VLANs, VPN e IDS/IPS.',
    advantages: [
      { tag: 'UI moderna e aberta', explanation: 'Interface responsiva com busca rápida, API REST e plugins abundantes.' },
      { tag: 'WireGuard & Suricata', explanation: 'VPN de alta velocidade, IDS/IPS e suporte a Zenarmor L7.' },
      { tag: 'Alta disponibilidade', explanation: 'Failover CARP/pfsync para clusters de firewall ativos/passivos.' }
    ],
    examples: 'Gateway de rede doméstica/SMB, Firewall virtual em Proxmox, Roteador VLAN',
    detailedExamples: [
      { title: 'Firewall de Borda N100', description: 'Proteja VLANs (IoT, Servidores, Convidados) com IDS/IPS e WireGuard.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '8 GB RAM / 4 núcleos / SSD 32 GB+ / NICs Intel',
    difficulty: 'Médio',
    targetAudience: 'Admins de Rede, SMBs e Homelabbers',
    subcategories: ['Firewall', 'Redes', 'BSD'],
    repoUrl: 'https://github.com/opnsense/core',
    downloadUrl: 'https://opnsense.org/download/',
    implementationGuide: 'Altamente recomendado utilizar placas de rede Intel/Realtek suportadas (ou virtio em VMs).',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 50, personalUse: 98, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Menu console OPNsense', command: 'opnsense-shell', description: 'Acesso rápido a reset de IP, SSH e atualização.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem DVD/VGA', description: 'Acesse opnsense.org/download/.' },
      { title: 'Atribuir WAN/LAN', description: 'Defina interfaces no console e finalize no assistente web.' }
    ]
  },
  {
    id: 'pfsense',
    position: 42,
    name: 'pfSense CE',
    focus: 'Firewall e roteador open-source clássico baseado em FreeBSD, mantido pela Netgate e amplamente implantado em empresas e labs.',
    advantages: [
      { tag: 'Histórico consolidado', explanation: 'Décadas de uso em produção com enorme documentação comunitária.' },
      { tag: 'pfBlockerNG & VPN', explanation: 'Bloqueio avançado DNS/IP, OpenVPN e WireGuard maduros.' },
      { tag: 'Roteamento robusto', explanation: 'Multi-WAN, failover, VLANs e shapers de tráfego.' }
    ],
    examples: 'Firewalls corporativos SMB, Gateways VPN site-to-site, Roteadores lab',
    detailedExamples: [
      { title: 'Gateway Multi-WAN', description: 'Combine dois links de internet com failover automático e VPN corporativa.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '4–8 GB RAM / 4 núcleos / SSD 32 GB+',
    difficulty: 'Médio',
    targetAudience: 'Admins de Rede, MSPs e SMBs',
    subcategories: ['Firewall', 'Redes', 'BSD'],
    repoUrl: 'https://github.com/pfsense/pfsense',
    downloadUrl: 'https://www.pfsense.org/download/',
    implementationGuide: 'O download do instalador Netgate requer conta gratuita na loja Netgate.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 40, personalUse: 88, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status PF', command: 'pfctl -s info', description: 'Mostra estatísticas ativas do packet filter FreeBSD.' }
    ],
    installationSteps: [
      { title: 'Obter Netgate Installer', description: 'Acesse pfsense.org/download/ e crie conta gratuita.' },
      { title: 'Configurar WAN/LAN', description: 'Defina interfaces e finalize configuração via GUI.' }
    ]
  },
  {
    id: 'vyos',
    position: 43,
    name: 'VyOS (Network OS)',
    focus: 'Sistema operacional de roteamento de rede baseado em Debian com CLI unificada estilo JunOS (BGP, OSPF, WireGuard, VXLAN).',
    advantages: [
      { tag: 'Roteamento enterprise', explanation: 'Suporte completo a BGP, OSPF, MPLS, VXLAN, VRF e EVPN via FRR.' },
      { tag: 'Config declarativa', explanation: 'Commit/rollback atômico de rede em único arquivo de configuração.' },
      { tag: 'Automação fácil', explanation: 'Perfeito para Terraform, Ansible e topologias virtuais EVPN/WireGuard.' }
    ],
    examples: 'Roteadores virtuais de datacenter, Labs BGP/CCNP, VPN concentrator',
    detailedExamples: [
      { title: 'Core Router Virtual', description: 'Interconecte múltiplas VPCs/filiais usando BGP sobre túneis WireGuard.' }
    ],
    hardwareMin: '1 GB RAM / 2 núcleos / 4 GB Disco',
    hardwareRec: '4 GB RAM / 4 núcleos / 16 GB SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Rede, ISPs e DevOps',
    subcategories: ['Roteamento', 'Redes', 'Enterprise'],
    repoUrl: 'https://github.com/vyos/vyos-build',
    downloadUrl: 'https://vyos.io/get-vyos',
    implementationGuide: 'Rolling releases gratuitas em downloads.vyos.io; LTS requer assinatura ou status de contribuidor.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 80, personalUse: 75, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Entrar em config', command: 'configure && show interfaces', description: 'Acessa modo de configuração transacional VyOS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Rolling', description: 'Acesse vyos.io/get-vyos ou downloads.vyos.io.' },
      { title: 'Instalar imagem', description: 'Execute install image no console live.' }
    ]
  },
  {
    id: 'openwrt',
    position: 44,
    name: 'OpenWrt',
    focus: 'Sistema Linux embarcado líder mundial para roteadores Wi-Fi, access points e gateways leves ARM/MIPS/x86.',
    advantages: [
      { tag: 'Extremamente leve', explanation: 'Roda em roteadores com pouquíssima RAM e flash.' },
      { tag: 'SQM/CAKE & VLANs', explanation: 'Controle de bufferbloat exemplar, multi-SSID e WireGuard.' },
      { tag: 'Compatibilidade massiva', explanation: 'Suporta milhares de modelos de roteadores além de x86/VMs.' }
    ],
    examples: 'Roteadores Wi-Fi personalizados, Access Points com VLANs, Mini-PCs x86',
    detailedExamples: [
      { title: 'Roteador Sem Bufferbloat', description: 'Aplique SQM/CAKE para baixa latência mesmo com links saturados.' }
    ],
    hardwareMin: '64 MB RAM / Flash 16 MB',
    hardwareRec: '512 MB+ RAM / ARM ou x86_64',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas de Rede, Homelabbers e ISPs',
    subcategories: ['Roteamento', 'Firewall', 'Leve'],
    repoUrl: 'https://github.com/openwrt/openwrt',
    downloadUrl: 'https://openwrt.org/downloads',
    implementationGuide: 'Utilize o Firmware Selector oficial para gerar a imagem exata do seu modelo de roteador.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 70, personalUse: 100, edgeComputing: 98 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar pacotes', command: 'opkg update', description: 'Atualiza índice de pacotes (ou apk em versões mais recentes).' }
    ],
    installationSteps: [
      { title: 'Selecionar hardware', description: 'Consulte openwrt.org/downloads e confirme a revisão do hardware.' },
      { title: 'Gravar firmware', description: 'Instale via painel web ou sysupgrade e acesse LuCI em 192.168.1.1.' }
    ]
  },
  {
    id: 'ipfire',
    position: 45,
    name: 'IPFire',
    focus: 'Distribuição Linux de firewall modular focada em segurança por zonas de rede (Red, Green, Orange, Blue) e IPS nativo.',
    advantages: [
      { tag: 'Zonas claras', explanation: 'Separação intuitiva entre Internet, LAN, DMZ e Wi-Fi.' },
      { tag: 'IPS & Proxy integrados', explanation: 'Inclui Suricata, Squid, OpenVPN e atualizações via Pakfire.' },
      { tag: 'Hardening nativo', explanation: 'Kernel e userland endurecidos voltados a segurança de perímetro.' }
    ],
    examples: 'Firewall de pequenas empresas, Escolas, Redes segmentadas com DMZ',
    detailedExamples: [
      { title: 'Perímetro com DMZ', description: 'Isole servidores públicos na zona Orange protegendo a rede interna Green.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 8 GB Disco',
    hardwareRec: '4 GB RAM / 2+ núcleos / SSD 32 GB',
    difficulty: 'Médio',
    targetAudience: 'Admins de Rede e Pequenas Empresas',
    subcategories: ['Firewall', 'Segurança', 'Redes'],
    repoUrl: 'https://git.ipfire.org/',
    downloadUrl: 'https://www.ipfire.org/downloads',
    implementationGuide: 'Disponível para x86_64 e arquiteturas ARM selecionadas.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 40, personalUse: 82, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Gerenciar pacotes', command: 'pakfire update', description: 'Atualiza lista de add-ons via Pakfire.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO IPFire', description: 'Acesse ipfire.org/downloads.' },
      { title: 'Configurar zonas', description: 'Atribua interfaces Red/Green/Orange/Blue no assistente.' }
    ]
  },
  {
    id: 'armbian',
    position: 46,
    name: 'Armbian',
    focus: 'Distribuição Debian/Ubuntu altamente otimizada para dezenas de SBCs ARM e RISC-V (Orange Pi, Rockchip, NanoPi, Odroid).',
    advantages: [
      { tag: 'Suporte SBC amplo', explanation: 'Kernels ajustados especificamente para placas Rockchip, Allwinner e Amlogic.' },
      { tag: 'armbian-config', explanation: 'Ferramenta prática para instalar Docker, ajustar rede e NVMe.' },
      { tag: 'Performance energética', explanation: 'Ideal para homelabs 24/7 consumindo poucos watts.' }
    ],
    examples: 'Clusters ARM de baixo consumo, Servidores Docker em Orange Pi / NanoPi',
    detailedExamples: [
      { title: 'Cluster SBC Low-Power', description: 'Monte um cluster K3s silencioso em placas Rockchip RK3588.' }
    ],
    hardwareMin: '512 MB RAM / SBC ARM / 8 GB SD',
    hardwareRec: '4–16 GB RAM / SBC RK3588 / NVMe SSD',
    difficulty: 'Fácil',
    targetAudience: 'Makers, Homelabbers e Engenheiros ARM',
    subcategories: ['SBC', 'ARM', 'Leve'],
    repoUrl: 'https://github.com/armbian/build',
    downloadUrl: 'https://www.armbian.com/',
    implementationGuide: 'Escolha a imagem minimal (CLI) Debian ou Ubuntu específica para o modelo exato da placa.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 70, personalUse: 98, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Excelente (W)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Painel CLI', command: 'sudo armbian-config', description: 'Configura rede, kernel, overlays e software.' }
    ],
    installationSteps: [
      { title: 'Selecionar placa', description: 'Acesse armbian.com e filtre pelo seu SBC.' },
      { title: 'Gravar imagem', description: 'Grave no SD/eMMC com BalenaEtcher e faça boot inicial.' }
    ]
  },
  {
    id: 'raspberry-pi-os',
    position: 47,
    name: 'Raspberry Pi OS (Lite 64-bit)',
    focus: 'Sistema operacional oficial baseado em Debian da Raspberry Pi Foundation (edição Lite sem interface gráfica para servidores).',
    advantages: [
      { tag: 'Suporte oficial', explanation: 'Máxima compatibilidade com firmware, câmeras, GPIO e hats PCIe/NVMe.' },
      { tag: 'Pi Imager headless', explanation: 'Pré-configure SSH, usuário e Wi-Fi antes do primeiro boot.' },
      { tag: 'Comunidade gigante', explanation: 'Tutoriais e pacotes disponíveis para praticamente qualquer uso.' }
    ],
    examples: 'Pi-hole, Home Assistant, Docker, nós K3s e projetos educacionais',
    detailedExamples: [
      { title: 'Servidor Headless Pi 5', description: 'Suba Docker e serviços 24/7 com SSD NVMe via HAT PCIe.' }
    ],
    hardwareMin: '512 MB RAM / RPi Zero 2 W / 8 GB SD',
    hardwareRec: '4–8 GB RAM / Raspberry Pi 5 / NVMe SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes, Educadores e Homelabbers',
    subcategories: ['SBC', 'ARM', 'Geral'],
    repoUrl: 'https://github.com/raspberrypi/linux',
    downloadUrl: 'https://www.raspberrypi.com/software/operating-systems/',
    implementationGuide: 'Prefira sempre a edição Lite 64-bit para servidores sem monitor.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 65, personalUse: 100, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Atualizar sistema', command: 'sudo apt update && sudo apt full-upgrade -y', description: 'Atualiza pacotes e firmware Raspberry Pi.' }
    ],
    installationSteps: [
      { title: 'Usar Raspberry Pi Imager', description: 'Baixe em raspberrypi.com/software/operating-systems/.' },
      { title: 'Configurar OS customization', description: 'Defina hostname, SSH e usuário antes de gravar.' }
    ]
  },
  {
    id: 'openbsd',
    position: 48,
    name: 'OpenBSD',
    focus: 'Sistema operacional Unix lendário pela segurança proativa, auditoria rigorosa, OpenSSH, firewall PF, pledge/unveil e vmm.',
    advantages: [
      { tag: 'Segurança por padrão', explanation: 'Criptografia moderna, privilege separation e documentação exemplar.' },
      { tag: 'Ecossistema coeso', explanation: 'Inclui PF, httpd, relayd, bgpd, ntpd e hipervisor vmm no sistema base.' },
      { tag: 'Estabilidade extrema', explanation: 'Releases previsíveis semestralmente com upgrades limpos (sysupgrade).' }
    ],
    examples: 'Roteadores/firewalls PF, Servidores web/proxy seguros, Hosts vmm enxutos',
    detailedExamples: [
      { title: 'Firewall/Proxy Ultra-Seguro', description: 'Combine PF + relayd + httpd em uma instalação mínima e auditável.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 8 GB Disco',
    hardwareRec: '4–8 GB RAM / 2+ núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Admins BSD e Especialistas em Segurança',
    subcategories: ['BSD', 'Segurança', 'Unix'],
    repoUrl: 'https://github.com/openbsd/src',
    downloadUrl: 'https://www.openbsd.org/faq/faq4.html',
    implementationGuide: 'Consulte o FAQ oficial — reconhecido como uma das melhores documentações da computação.',
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 90, personalUse: 72, edgeComputing: 82 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Aplicar patches', command: 'doas syspatch', description: 'Instala correções de segurança oficiais binárias.' },
      { title: 'Recarregar firewall PF', command: 'doas pfctl -f /etc/pf.conf', description: 'Valida e aplica regras PF.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO installXX', description: 'Obtenha em openbsd.org e siga o guia de instalação FAQ 4.' },
      { title: 'Atualizar com syspatch', description: 'Aplique correções imediatamente após o primeiro boot.' }
    ]
  },
  {
    id: 'netbsd',
    position: 49,
    name: 'NetBSD',
    focus: 'Sistema BSD renomado pela portabilidade extrema ("Of course it runs NetBSD"), design limpo, pkgsrc e hipervisor NVMM.',
    advantages: [
      { tag: 'Portabilidade recorde', explanation: 'Suporta dezenas de arquiteturas clássicas e modernas.' },
      { tag: 'pkgsrc multi-OS', explanation: 'Ecossistema portátil de pacotes também usado em illumos e macOS.' },
      { tag: 'NVMM nativo', explanation: 'Backend de virtualização enxuto integrado diretamente ao QEMU.' }
    ],
    examples: 'Servidores enxutos BSD, Pesquisa em SO, Sistemas embarcados',
    detailedExamples: [
      { title: 'Host QEMU + NVMM', description: 'Execute VMs aceleradas com uma pilha BSD minimalista.' }
    ],
    hardwareMin: '256 MB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '4 GB+ RAM / 2+ núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Admins BSD, Pesquisadores e Entusiastas',
    subcategories: ['BSD', 'Unix', 'Minimalista'],
    repoUrl: 'https://github.com/NetBSD/src',
    downloadUrl: 'https://www.netbsd.org/releases/',
    implementationGuide: 'Releases oficiais para amd64, arm64 e arquiteturas legadas em netbsd.org/releases/.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 95, personalUse: 60, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar pacote binário', command: 'pkgin install <pacote>', description: 'Usa pkgin para gerenciar pacotes do pkgsrc.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem release', description: 'Acesse netbsd.org/releases/.' },
      { title: 'Executar sysinst', description: 'Siga o instalador de texto clássico e configure rede.' }
    ]
  },
  {
    id: 'dragonflybsd',
    position: 50,
    name: 'DragonFly BSD',
    focus: 'Sistema BSD derivado do FreeBSD 4 focado em escalabilidade SMP, port do NVMM e filesystem avançado HAMMER2.',
    advantages: [
      { tag: 'HAMMER2', explanation: 'Sistema de arquivos moderno com snapshots instantâneos, compressão e replicação.' },
      { tag: 'Design SMP', explanation: 'Arquitetura dedicada ao escalonamento eficiente em múltiplos núcleos.' },
      { tag: 'NVMM portado', explanation: 'Suporta aceleração de hardware KVM-like via QEMU.' }
    ],
    examples: 'Servidores BSD de storage HAMMER2, Pesquisa acadêmica em filesystems',
    detailedExamples: [
      { title: 'Servidor HAMMER2', description: 'Use snapshots eficientes e integridade checksum nativa sem OpenZFS.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '8 GB+ RAM / 4+ núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Admins Unix/BSD e Pesquisadores',
    subcategories: ['BSD', 'Unix', 'Performance'],
    repoUrl: 'https://github.com/DragonFlyBSD/DragonFlyBSD',
    downloadUrl: 'https://www.dragonflybsd.org/download/',
    implementationGuide: 'Suporta x86_64 com instalador live e documentação oficial no site do projeto.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 95, personalUse: 52, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Info HAMMER2', command: 'hammer2 info', description: 'Mostra status e uso dos volumes HAMMER2.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO/IMG', description: 'Acesse dragonflybsd.org/download/.' },
      { title: 'Instalar com HAMMER2', description: 'Siga o instalador live selecionando HAMMER2 como raiz.' }
    ]
  },
  {
    id: 'hardenedbsd',
    position: 51,
    name: 'HardenedBSD',
    focus: 'Fork do FreeBSD focado em segurança defensiva com ASLR reforçado, SafeStack, CFI e restrições avançadas de memória.',
    advantages: [
      { tag: 'Exploit mitigations', explanation: 'Implementações avançadas de ASLR, Cross-DSO CFI e hardening de runtime.' },
      { tag: 'Base FreeBSD', explanation: 'Mantém ZFS, Jails e compatibilidade com grande parte do ecossistema FreeBSD.' },
      { tag: 'Controle granular', explanation: 'Utilitário hbsdcontrol permite ajustar políticas por binário.' }
    ],
    examples: 'Servidores expostos à internet, Jails endurecidas, Labs de segurança',
    detailedExamples: [
      { title: 'Jails com Mitigação de Memória', description: 'Execute serviços públicos com proteções extras contra exploits de memória.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4 GB+ RAM / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Especialistas em Segurança e Admins BSD',
    subcategories: ['BSD', 'Segurança', 'Unix'],
    repoUrl: 'https://git.hardenedbsd.org/',
    downloadUrl: 'https://hardenedbsd.org/',
    implementationGuide: 'Disponível através dos mirrors oficiais listados em hardenedbsd.org.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 92, personalUse: 58, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Checar status hardening', command: 'hbsdcontrol pax status /bin/sh', description: 'Inspeciona mitigações ativas em um binário.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO oficial', description: 'Consulte hardenedbsd.org para mirrors atualizados.' },
      { title: 'Instalar com ZFS', description: 'Siga o instalador bsdinstall e configure PF/SSH.' }
    ]
  },
  {
    id: 'openindiana',
    position: 52,
    name: 'OpenIndiana (illumos)',
    focus: 'Distribuição comunitária que preserva e evolui o legado do OpenSolaris com OpenZFS, DTrace, SMF, Zones e bhyve.',
    advantages: [
      { tag: 'OpenZFS & DTrace', explanation: 'Ferramentas históricas de armazenamento e observabilidade em produção.' },
      { tag: 'Boot Environments', explanation: 'Atualizações seguras via beadm permitindo rollback instantâneo.' },
      { tag: 'Zones + bhyve', explanation: 'Suporte a containers nativos Solaris e máquinas virtuais bhyve.' }
    ],
    examples: 'Workstations/servidores Unix ZFS, Preservação de ecossistema Solaris/illumos',
    detailedExamples: [
      { title: 'Servidor ZFS illumos', description: 'Gerencie snapshots e ambientes de boot seguros com zfs e beadm.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '16 GB+ RAM / 4+ núcleos / SSD ZFS',
    difficulty: 'Difícil',
    targetAudience: 'Admins Solaris/illumos e Entusiastas Unix',
    subcategories: ['illumos', 'Unix', 'ZFS'],
    repoUrl: 'https://github.com/OpenIndiana',
    downloadUrl: 'https://www.openindiana.org/download/',
    implementationGuide: 'Escolha a edição Text Install (servidor) ou Minimal para implantação headless.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 88, personalUse: 52, edgeComputing: 25 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar Boot Environments', command: 'beadm list', description: 'Exibe ambientes de inicialização ZFS.' },
      { title: 'Listar Zones', command: 'zoneadm list -cv', description: 'Mostra status de Zones e VMs bhyve.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Text', description: 'Acesse openindiana.org/download/.' },
      { title: 'Instalar em pool ZFS', description: 'Conclua o assistente e atualize pacotes com pkg update.' }
    ]
  }
];
