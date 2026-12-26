import { Platform } from './types';
import { attachVirtualizationMedia } from './virtualizationMedia';

const RAW_VIRTUALIZATION_PLATFORMS: Platform[] = [
  {
    id: 'proxmox',
    position: 1,
    name: 'Proxmox Virtual Environment (VE)',
    focus: 'A opção open-source mais popular para homelabs e SMBs. Baseado em Debian, KVM e LXC com importador nativo de VMware ESXi.',
    advantages: [
      { tag: 'Backup integrado', explanation: 'Suporte nativo a backups incrementais e deduplicação com Proxmox Backup Server (PBS).' },
      { tag: 'Cluster & Ceph', explanation: 'Alta disponibilidade, migração ao vivo e armazenamento distribuído Ceph na interface web.' },
      { tag: 'Migração ESXi', explanation: 'Assistente nativo para importar máquinas virtuais diretamente de hosts VMware ESXi.' }
    ],
    examples: 'Homelabs, Servidores de Produção, Clusters de Alta Disponibilidade, Alternativa ao ESXi',
    detailedExamples: [
      { title: 'Homelab Centralizado', description: 'Gerencie VMs Linux/Windows, GPU passthrough e containers LXC em uma única interface web.' },
      { title: 'Cluster Hyperconvergente', description: 'Combine 3 nós com Ceph + Proxmox Backup Server para alta disponibilidade sem licenciamento por core.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 32 GB',
    hardwareRec: '16–64 GB+ / 4+ núcleos / NVMe + ZFS',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers, SMBs e SysAdmins',
    subcategories: ['Bare-metal', 'Hypervisor', 'KVM', 'LXC', 'HCI'],
    repoUrl: 'https://git.proxmox.com/',
    downloadUrl: 'https://www.proxmox.com/en/downloads',
    installCommand: 'qm list && pct list',
    implementationGuide: 'Gratuito com todos os recursos desbloqueados (assinatura opcional para repositório Enterprise e suporte).',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 45, personalUse: 100, edgeComputing: 70 },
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
      { title: 'Download ISO', description: 'Baixe a ISO oficial em proxmox.com/en/downloads.' },
      { title: 'Criar Mídia', description: 'Grave a ISO em um pendrive com Rufus, Ventoy ou BalenaEtcher.' },
      { title: 'Boot e Instalação', description: 'Siga o instalador gráfico (ZFS/EXT4) e acesse via https://IP:8006.' }
    ]
  },
  {
    id: 'xcp-ng',
    position: 2,
    name: 'XCP-ng (+ Xen Orchestra)',
    focus: 'Hipervisor bare-metal open-source baseado em Xen, sucessor comunitário do Citrix Hypervisor e alternativa enterprise ao ESXi.',
    advantages: [
      { tag: 'Estabilidade extrema', explanation: 'Arquitetura Xen madura focada em uptime e isolamento robusto.' },
      { tag: 'Alto desempenho', explanation: 'Excelente throughput de rede e baixa sobrecarga em I/O de disco.' },
      { tag: 'Xen Orchestra (Vates)', explanation: 'Gerenciamento centralizado, backups incrementais, replicação e migração de VMware.' }
    ],
    examples: 'Infraestrutura Crítica, Data Centers, Substituição de VMware/Citrix',
    detailedExamples: [
      { title: 'Pool Enterprise Vates', description: 'Gerencie dezenas de hosts XCP-ng com backups S3 e replicação contínua via Xen Orchestra.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 46 GB',
    hardwareRec: '32 GB+ / 8+ núcleos / SSD NVMe',
    difficulty: 'Médio',
    targetAudience: 'Empresas, MSPs e SysAdmins',
    subcategories: ['Bare-metal', 'Hypervisor', 'Xen', 'Enterprise'],
    repoUrl: 'https://github.com/xcp-ng/xcp',
    downloadUrl: 'https://xcp-ng.org/download',
    installCommand: 'xe vm-list',
    implementationGuide: 'Open-source gratuito com suporte comercial estruturado pela Vates (alternativa direta ao VMware vSphere).',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 35, personalUse: 80, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    deployDetails: {
      ftp: { description: 'Transferência de imagens via SFTP/SR.' },
      cli: { description: 'Gerenciamento via xe CLI ou SSH.', script: 'ssh root@<xcp-ng-ip>' }
    },
    commands: [
      { title: 'Listar Hosts', description: 'Lista os hosts no pool', command: 'xe host-list' },
      { title: 'Verificar VMs', description: 'Lista todas as VMs rodando', command: 'xe vm-list' }
    ],
    installationSteps: [
      { title: 'Download ISO', description: 'Baixe a ISO oficial do XCP-ng.' },
      { title: 'Instalação', description: 'Instale em bare-metal seguindo o assistente.' },
      { title: 'Xen Orchestra', description: 'Conecte ao Xen Orchestra (XOA ou compilado da fonte).' }
    ]
  },
  {
    id: 'kvm',
    position: 3,
    name: 'KVM (Kernel-based Virtual Machine)',
    focus: 'O padrão "de facto" do Linux. Transforma o kernel Linux em um hipervisor Tipo-1 com desempenho nativo.',
    advantages: [
      { tag: 'Performance nativa', explanation: 'Execução direta em hardware (Intel VT-x / AMD-V) e suporte a VFIO/GPU passthrough.' },
      { tag: 'Base da indústria', explanation: 'Motor por trás de Proxmox, AWS EC2, Google Cloud, OpenStack e Nutanix AHV.' },
      { tag: 'Gestão flexível', explanation: 'Compatível com libvirt, virsh, Cockpit, Virt-Manager e Terraform.' }
    ],
    examples: 'Nuvens Públicas, Servidores Linux, Workstations com GPU Passthrough',
    detailedExamples: [
      { title: 'Virtualização Nativa Linux', description: 'Transforme qualquer host Debian/Ubuntu/RHEL em hipervisor robusto sem bloat.' }
    ],
    hardwareMin: '2 GB / 1 núcleo / 20 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores, SREs e SysAdmins Linux',
    subcategories: ['Bare-metal', 'Kernel', 'Linux', 'Hypervisor'],
    repoUrl: 'https://git.kernel.org/pub/scm/virt/kvm/kvm.git',
    downloadUrl: 'https://www.linux-kvm.org/',
    installCommand: 'sudo apt install qemu-kvm libvirt-daemon-system virtinst virt-manager',
    implementationGuide: 'Integrado diretamente ao kernel Linux desde a versão 2.6.20; combine com Cockpit para UI web leve.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 85, personalUse: 70, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Nativa', efficiency: 'Nativa' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Verificar KVM', command: 'lsmod | grep kvm', description: 'Confirma módulos KVM carregados.' },
      { title: 'Listar VMs', command: 'virsh list --all', description: 'Lista VMs via libvirt.' }
    ],
    installationSteps: [
      { title: 'Verificar suporte', description: 'Execute `egrep -c "(vmx|svm)" /proc/cpuinfo`.' },
      { title: 'Instalar pacotes', description: 'Instale qemu-kvm, libvirt e virt-manager.' },
      { title: 'Habilitar serviço', description: 'Execute `sudo systemctl enable --now libvirtd`.' }
    ]
  },
  {
    id: 'incus',
    position: 4,
    name: 'Incus (Sucessor do LXD)',
    focus: 'Gerenciador moderno da comunidade Linux Containers para containers de sistema e VMs KVM sob uma única API.',
    advantages: [
      { tag: 'Containers + VMs', explanation: 'Gerencie containers de sistema ultraleves e VMs completas na mesma CLI/API.' },
      { tag: 'Clustering integrado', explanation: 'Alta disponibilidade, ZFS/Ceph e migração sem complicação.' },
      { tag: 'Apache 2.0', explanation: 'Totalmente open-source e independente da Canonical.' }
    ],
    examples: 'Homelabs modernos, PaaS internos, Ambientes de desenvolvimento',
    detailedExamples: [
      { title: 'Cluster Incus + UI', description: 'Rode dezenas de containers Debian/Alpine e VMs Windows com consumo mínimo.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 10 GB',
    hardwareRec: '8 GB / 4 núcleos / 60 GB SSD (ZFS)',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores, Homelabbers e Engenheiros Linux',
    subcategories: ['Containers', 'KVM', 'Cluster', 'Moderno'],
    repoUrl: 'https://github.com/lxc/incus',
    downloadUrl: 'https://linuxcontainers.org/incus/docs/main/installing/',
    installCommand: 'sudo apt install incus && sudo incus admin init',
    implementationGuide: 'Adotado inclusive pelo TrueNAS SCALE para virtualização unificada de instâncias.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 55, personalUse: 98, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar Instâncias', command: 'incus list', description: 'Lista containers e VMs.' },
      { title: 'Criar Container', command: 'incus launch images:debian/12 my-debian', description: 'Inicia novo container Debian.' },
      { title: 'Criar VM', command: 'incus launch images:ubuntu/24.04 my-vm --vm', description: 'Inicia uma VM KVM completa.' }
    ],
    installationSteps: [
      { title: 'Instalar Incus', description: 'Use o repositório oficial da distro ou Zabbly.' },
      { title: 'Inicializar', description: 'Execute `incus admin init` para rede e storage.' },
      { title: 'Lançar instância', description: 'Use `incus launch` com ou sem `--vm`.' }
    ]
  },
  {
    id: 'harvester',
    position: 5,
    name: 'Harvester (SUSE HCI)',
    focus: 'Infraestrutura hiperconvergente (HCI) open-source construída sobre Kubernetes, KubeVirt e Longhorn.',
    advantages: [
      { tag: 'VMs + Kubernetes', explanation: 'Execute VMs tradicionais lado a lado com workloads containerizados.' },
      { tag: 'Longhorn integrado', explanation: 'Armazenamento em bloco distribuído e snapshots diretamente na interface.' },
      { tag: 'Integração Rancher', explanation: 'Gerenciamento multi-cluster nativo para times cloud-native.' }
    ],
    examples: 'Clusters HCI modernos, Edge enterprise, Migração VMware → Kubernetes',
    detailedExamples: [
      { title: 'HCI Cloud-Native', description: 'Substitua vSphere + vSAN por uma plataforma 100% open-source baseada em K8s.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / 250 GB SSD',
    hardwareRec: '64–128 GB+ / 16+ núcleos / NVMe dedicado',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Equipes Cloud-Native, SREs e Empresas',
    subcategories: ['HCI', 'Kubernetes', 'KubeVirt', 'Bare-metal'],
    repoUrl: 'https://github.com/harvester/harvester',
    downloadUrl: 'https://harvesterhci.io/',
    installCommand: 'curl -sSfL https://github.com/harvester/harvester/releases/latest',
    implementationGuide: 'Gratuito e open-source (Apache 2.0); suporte corporativo opcional pela SUSE.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 60, personalUse: 65, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (HCI)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs no K8s', command: 'kubectl get vms -A', description: 'Exibe VMs gerenciadas via KubeVirt.' }
    ],
    installationSteps: [
      { title: 'Download ISO', description: 'Obtenha a ISO oficial nos releases do GitHub do Harvester.' },
      { title: 'Boot e Cluster', description: 'Crie o primeiro nó ou ingresse nós adicionais no cluster HCI.' }
    ]
  },
  {
    id: 'kubevirt',
    position: 6,
    name: 'KubeVirt',
    focus: 'Extensão CNCF que permite executar e gerenciar máquinas virtuais (KVM) nativamente dentro de clusters Kubernetes.',
    advantages: [
      { tag: 'API única', explanation: 'Controle VMs e Pods usando kubectl, Helm, GitOps (ArgoCD) e RBAC padrão.' },
      { tag: 'Live Migration', explanation: 'Migração ao vivo de VMs entre nós do cluster Kubernetes.' },
      { tag: 'Ecossistema CNCF', explanation: 'Base técnica do Harvester e do Red Hat OpenShift Virtualization.' }
    ],
    examples: 'Modernização gradual de VMs legadas, Plataformas PaaS híbridas',
    detailedExamples: [
      { title: 'VMs via GitOps', description: 'Versione máquinas virtuais inteiras em YAML junto aos seus deployments K8s.' }
    ],
    hardwareMin: '8 GB / 4 núcleos / 40 GB (Cluster K8s)',
    hardwareRec: '32 GB+ / 8+ núcleos / Storage CSI',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Plataforma e Arquitetos K8s',
    subcategories: ['Kubernetes', 'KVM', 'Cloud-Native', 'CNCF'],
    repoUrl: 'https://github.com/kubevirt/kubevirt',
    downloadUrl: 'https://github.com/kubevirt/kubevirt/releases',
    installCommand: 'kubectl apply -f https://github.com/kubevirt/kubevirt/releases/latest/download/kubevirt-operator.yaml',
    implementationGuide: 'Instale via operator YAML e utilize a CLI `virtctl` para console, VNC e live migration.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 70, personalUse: 50, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Status KubeVirt', command: 'kubectl get kubevirt -n kubevirt', description: 'Checa estado do operator.' },
      { title: 'Console VM', command: 'virtctl console <vm-name>', description: 'Acessa console serial da VM.' }
    ],
    installationSteps: [
      { title: 'Instalar Operator', description: 'Aplique o manifesto kubevirt-operator.yaml no cluster.' },
      { title: 'Instalar virtctl', description: 'Baixe o binário virtctl dos releases oficiais.' }
    ]
  },
  {
    id: 'vmware-esxi',
    position: 7,
    name: 'VMware ESXi / vSphere Foundation',
    focus: 'Hipervisor Tipo-1 clássico que definiu o mercado enterprise por duas décadas (agora sob gestão e licenciamento Broadcom).',
    advantages: [
      { tag: 'Ecossistema histórico', explanation: 'Máxima compatibilidade com ferramentas corporativas de backup e compliance.' },
      { tag: 'Estabilidade comprovada', explanation: 'Padrão consolidado em grandes data centers legados e redes críticas.' },
      { tag: 'vMotion & DRS', explanation: 'Recursos avançados de migração e balanceamento automático via vCenter.' }
    ],
    examples: 'Grandes empresas, Data centers legados, Certificações VCP',
    detailedExamples: [
      { title: 'Ambiente Enterprise Consolidado', description: 'Suporta clusters massivos vSphere/vSAN com licenciamento por assinatura Broadcom.' }
    ],
    hardwareMin: '8 GB / 2 núcleos / 32 GB (HCL)',
    hardwareRec: '64–256 GB+ / Dual Xeon/EPYC / SAN ou vSAN',
    difficulty: 'Médio',
    targetAudience: 'Empresas e Administradores VMware',
    subcategories: ['Bare-metal', 'Enterprise', 'Pago', 'Hypervisor'],
    repoUrl: 'https://www.vmware.com/products/cloud-infrastructure/vsphere',
    downloadUrl: 'https://support.broadcom.com/',
    installCommand: 'esxcli vm process list',
    implementationGuide: 'Exige conta no portal Broadcom Support e assinatura VCF/vSphere Foundation (custo elevado pós-aquisição).',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 20, personalUse: 25, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs ativas', command: 'esxcli vm process list', description: 'Exibe VMs executando no host ESXi.' },
      { title: 'Versão ESXi', command: 'vmware -vl', description: 'Mostra build e versão exata.' }
    ],
    installationSteps: [
      { title: 'Portal Broadcom', description: 'Acesse support.broadcom.com com assinatura válida.' },
      { title: 'Gravar ISO', description: 'Instale via IPMI/iDRAC/iLO em hardware homologado (HCL).' }
    ]
  },
  {
    id: 'vmware-workstation',
    position: 8,
    name: 'VMware Workstation Pro / Fusion',
    focus: 'Hipervisor desktop Tipo-2 lendário para Windows, Linux e macOS — agora GRATUITO para uso pessoal, educacional e comercial.',
    advantages: [
      { tag: 'Gratuito (Broadcom)', explanation: 'Licença Pro liberada gratuitamente para todos os usos sem limitação de recursos.' },
      { tag: 'Redes virtuais avançadas', explanation: 'Topologias NAT, Host-Only, VLANs e snapshots rápidos para laboratórios.' },
      { tag: 'Nested Virtualization', explanation: 'Excelente suporte para rodar ESXi, Hyper-V ou Proxmox dentro de VMs.' }
    ],
    examples: 'Laboratórios locais, Testes de segurança, Desenvolvimento cross-OS',
    detailedExamples: [
      { title: 'Lab Completo no Desktop', description: 'Simule clusters Linux, Windows Server e firewalls virtuais no seu PC.' }
    ],
    hardwareMin: '8 GB / 4 núcleos / 40 GB SSD',
    hardwareRec: '32 GB+ / 8+ núcleos / NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores, Estudantes e Profissionais de TI',
    subcategories: ['Desktop', 'Tipo-2', 'Grátis', 'Lab'],
    repoUrl: 'https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion',
    downloadUrl: 'https://support.broadcom.com/',
    installCommand: 'winget install VMware.WorkstationPro',
    implementationGuide: 'Faça registro gratuito em support.broadcom.com e navegue até VMware Cloud Foundation → My Downloads → Workstation Pro / Fusion.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 70, personalUse: 100, edgeComputing: 20 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs (vmrun)', command: 'vmrun list', description: 'Exibe máquinas em execução via CLI.' }
    ],
    installationSteps: [
      { title: 'Criar conta Broadcom', description: 'Registre-se gratuitamente em support.broadcom.com.' },
      { title: 'Baixar instalador', description: 'Selecione Workstation Pro (Win/Linux) ou Fusion (macOS).' }
    ]
  },
  {
    id: 'hyper-v',
    position: 9,
    name: 'Microsoft Hyper-V',
    focus: 'Hipervisor Tipo-1 nativo integrado ao Windows Pro/Enterprise e Windows Server para ambientes corporativos Microsoft.',
    advantages: [
      { tag: 'Integrado ao Windows', explanation: 'Sem custo extra em licenças Windows Pro/Server e base do WSL2.' },
      { tag: 'Integração Active Directory', explanation: 'Failover Clustering, Réplica Hyper-V e integração nativa com System Center/WAC.' },
      { tag: 'Alta performance', explanation: 'Overhead baixíssimo para VMs Windows e Linux (Generation 2).' }
    ],
    examples: 'Redes Windows corporativas, Homelabs Windows Server, Ambientes WSL2',
    detailedExamples: [
      { title: 'Cluster Windows Server', description: 'Alta disponibilidade integrada ao Windows Admin Center e PowerShell.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '32 GB+ / 8+ núcleos / NVMe',
    difficulty: 'Médio',
    targetAudience: 'Admins Windows e Empresas Microsoft',
    subcategories: ['Tipo-1', 'Windows', 'Enterprise', 'Grátis'],
    repoUrl: 'https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/',
    downloadUrl: 'https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2025',
    installCommand: 'Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All',
    implementationGuide: 'No Windows 11 Pro basta ativar via Recursos do Windows ou PowerShell como Administrador.',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 30, personalUse: 85, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'Get-VM', description: 'Lista VMs via PowerShell.' },
      { title: 'Ativar Hyper-V', command: 'Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All', description: 'Habilita role no Windows.' }
    ],
    installationSteps: [
      { title: 'Habilitar recurso', description: 'Execute o comando PowerShell acima e reinicie.' },
      { title: 'Hyper-V Manager', description: 'Abra o Gerenciador do Hyper-V ou Windows Admin Center.' }
    ]
  },
  {
    id: 'azure-local',
    position: 10,
    name: 'Azure Local (ex-Azure Stack HCI)',
    focus: 'Plataforma hiperconvergente híbrida da Microsoft que conecta clusters Hyper-V locais diretamente ao plano de controle do Azure.',
    advantages: [
      { tag: 'Nuvem híbrida nativa', explanation: 'Gerencie VMs e clusters AKS on-premises a partir do Azure Portal.' },
      { tag: 'Storage Spaces Direct', explanation: 'Armazenamento definido por software de alto desempenho e resiliência.' },
      { tag: 'Alternativa Enterprise MS', explanation: 'Substituto moderno da Microsoft ao antigo Hyper-V Server standalone.' }
    ],
    examples: 'Filiais corporativas, Edge híbrido Microsoft, Infraestrutura regulada',
    detailedExamples: [
      { title: 'Cluster Integrado ao Azure', description: 'Faturamento e governança unificados com Azure Arc.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD NVMe',
    hardwareRec: '128 GB+ / Hardware certificado Azure Local',
    difficulty: 'Difícil',
    targetAudience: 'Empresas com ecossistema Azure',
    subcategories: ['HCI', 'Híbrido', 'Microsoft', 'Enterprise'],
    repoUrl: 'https://learn.microsoft.com/azure/azure-local/',
    downloadUrl: 'https://portal.azure.com/',
    implementationGuide: 'O download da imagem é obtido diretamente no Azure Portal → Azure Local → Download software.',
    applicabilityMetrics: { enterpriseReady: 97, researchFocus: 20, personalUse: 15, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (HCI)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Verificar Azure Arc', command: 'azcmagent show', description: 'Exibe status de conexão com o Azure.' }
    ],
    installationSteps: [
      { title: 'Baixar no Portal', description: 'Acesse portal.azure.com → Azure Local.' },
      { title: 'Provisionar cluster', description: 'Registre os nós via Azure Arc e implante S2D.' }
    ]
  },
  {
    id: 'nutanix-ahv',
    position: 11,
    name: 'Nutanix AHV (Community Edition)',
    focus: 'Plataforma HCI líder enterprise baseada em KVM e gerenciada pelo Prism — principal concorrente corporativo direto do VMware vSAN.',
    advantages: [
      { tag: 'Prism Console', explanation: 'Interface de administração elogiada pela simplicidade e automação.' },
      { tag: 'ADSF Storage', explanation: 'Armazenamento distribuído resiliente sem necessidade de SAN externa.' },
      { tag: 'Community Edition', explanation: 'Versão gratuita completa para laboratórios e provas de conceito.' }
    ],
    examples: 'Data centers enterprise, PoCs de migração VMware, Homelab avançado',
    detailedExamples: [
      { title: 'Migração VMware → AHV', description: 'Ferramenta Nutanix Move automatiza a conversão de VMs ESXi para AHV.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / 200 GB SSD + HDD',
    hardwareRec: '64–128 GB+ / 16+ núcleos / All-Flash NVMe',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Empresas Enterprise e Arquitetos HCI',
    subcategories: ['HCI', 'KVM', 'Enterprise', 'Community'],
    repoUrl: 'https://next.nutanix.com/',
    downloadUrl: 'https://www.nutanix.com/products/community-edition',
    implementationGuide: 'A edição Community (CE) exige cadastro gratuito no portal Nutanix para baixar a ISO instaladora.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 30, personalUse: 55, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs (acli)', command: 'acli vm.list', description: 'Lista VMs no cluster AHV.' }
    ],
    installationSteps: [
      { title: 'Download Nutanix CE', description: 'Registre-se em nutanix.com/products/community-edition.' },
      { title: 'Instalar CVM + AHV', description: 'Grave em pendrive e configure rede/IP da Controller VM.' }
    ]
  },
  {
    id: 'virtualbox',
    position: 12,
    name: 'Oracle VM VirtualBox',
    focus: 'Hipervisor Tipo-2 clássico, gratuito e open-source com ampla compatibilidade entre Windows, Linux, macOS e Solaris.',
    advantages: [
      { tag: 'Multiplataforma total', explanation: 'Roda praticamente qualquer sistema convidado em Windows, Linux e Mac.' },
      { tag: 'Fácil aprendizado', explanation: 'Interface gráfica direta e snapshots simples para iniciantes.' },
      { tag: 'GPLv2', explanation: 'Núcleo aberto com suporte a extensão USB/RDP e integração Vagrant.' }
    ],
    examples: 'Aprendizado de Linux, Testes rápidos de desktop, Ambientes acadêmicos',
    detailedExamples: [
      { title: 'Sandbox Multi-OS', description: 'Teste distribuições Linux, Windows e BSD sem alterar seu sistema principal.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 15 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes, Estudantes e Desenvolvedores',
    subcategories: ['Desktop', 'Tipo-2', 'Open Source', 'Multiplataforma'],
    repoUrl: 'https://www.virtualbox.org/wiki/Downloads',
    downloadUrl: 'https://www.virtualbox.org/wiki/Downloads',
    installCommand: 'winget install Oracle.VirtualBox',
    implementationGuide: 'Atenção: o Extension Pack possui licença própria (PUEL); o núcleo VirtualBox é GPLv2 livre.',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 60, personalUse: 100, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Moderada', efficiency: 'Média' },
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'VBoxManage list vms', description: 'Exibe VMs registradas via CLI.' }
    ],
    installationSteps: [
      { title: 'Baixar instalador', description: 'Acesse virtualbox.org/wiki/Downloads.' },
      { title: 'Instalar Guest Additions', description: 'Melhora resolução de tela, clipboard e pastas compartilhadas.' }
    ]
  },
  {
    id: 'parallels-desktop',
    position: 13,
    name: 'Parallels Desktop (macOS)',
    focus: 'Principal hipervisor desktop comercial para Macs (Apple Silicon e Intel), famoso pelo modo Coherence e aceleração gráfica DirectX.',
    advantages: [
      { tag: 'Windows 11 ARM fluido', explanation: 'Certificado pela Microsoft para rodar Windows 11 em Macs M1/M2/M3/M4.' },
      { tag: 'Modo Coherence', explanation: 'Executa apps Windows lado a lado na área de trabalho do macOS.' },
      { tag: 'Gráficos otimizados', explanation: 'Aceleração 3D de ponta para apps profissionais e jogos leves.' }
    ],
    examples: 'Desenvolvimento Windows/macOS simultâneo, Apps CAD/Office em Mac',
    detailedExamples: [
      { title: 'Estação Híbrida Mac', description: 'Integre Visual Studio e Excel Windows diretamente ao Finder do macOS.' }
    ],
    hardwareMin: '8 GB / Apple Silicon ou Intel / 30 GB',
    hardwareRec: '16–32 GB+ / Mac M-Series / NVMe',
    difficulty: 'Muito fácil',
    targetAudience: 'Usuários macOS e Desenvolvedores',
    subcategories: ['macOS', 'Desktop', 'Tipo-2', 'Pago'],
    repoUrl: 'https://www.parallels.com/',
    downloadUrl: 'https://www.parallels.com/products/desktop/trial/',
    installCommand: 'brew install --cask parallels',
    implementationGuide: 'Comercial (assinatura ou licença perpétua), com período de teste gratuito oficial.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 40, personalUse: 100, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Excelente (ARM)' },
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs (prlctl)', command: 'prlctl list --all', description: 'Lista VMs pela linha de comando.' }
    ],
    installationSteps: [
      { title: 'Baixar DMG', description: 'Obtenha o instalador oficial ou use `brew install --cask parallels`.' },
      { title: 'Instalar Windows/Linux', description: 'Assistente baixa e configura automaticamente o SO convidado.' }
    ]
  },
  {
    id: 'utm',
    position: 14,
    name: 'UTM (macOS & iOS)',
    focus: 'Interface gráfica open-source sobre QEMU e Apple Virtualization.framework para rodar VMs nativas ou emular outras arquiteturas no Mac/iPad.',
    advantages: [
      { tag: 'Gratuito & Open Source', explanation: 'Código aberto no GitHub com download direto grátis.' },
      { tag: 'Duplo motor', explanation: 'Virtualização nativa ultrarrápida (Apple) + emulação total x86/ARM/PPC (QEMU).' },
      { tag: 'Suporte iOS/iPadOS', explanation: 'Permite executar ambientes Linux diretamente em iPads e iPhones.' }
    ],
    examples: 'Linux/Windows ARM no Mac, Emulação retro/x86 em Apple Silicon',
    detailedExamples: [
      { title: 'VM Linux Nativa no Mac', description: 'Use o Apple Virtualization backend para boot instantâneo e baixo uso de bateria.' }
    ],
    hardwareMin: '8 GB / Mac Apple Silicon ou Intel / 20 GB',
    hardwareRec: '16 GB+ / Mac M-Series',
    difficulty: 'Fácil',
    targetAudience: 'Usuários Mac, Devs e Entusiastas Retro/ARM',
    subcategories: ['macOS', 'QEMU', 'Open Source', 'Apple Silicon'],
    repoUrl: 'https://github.com/utmapp/UTM',
    downloadUrl: 'https://mac.getutm.app/',
    installCommand: 'brew install --cask utm',
    implementationGuide: 'Grátis via GitHub/mac.getutm.app; versão paga opcional na Mac App Store apenas para financiar o projeto.',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 80, personalUse: 100, edgeComputing: 20 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa (nativo)', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar via Brew', command: 'brew install --cask utm', description: 'Instala UTM no macOS.' }
    ],
    installationSteps: [
      { title: 'Download', description: 'Baixe em mac.getutm.app ou via Homebrew.' },
      { title: 'Galeria', description: 'Escolha uma VM pré-configurada ou carregue sua ISO.' }
    ]
  },
  {
    id: 'orbstack',
    position: 15,
    name: 'OrbStack (macOS)',
    focus: 'Substituto ultrarrápido e leve ao Docker Desktop no macOS, unindo containers Docker e máquinas virtuais Linux completas.',
    advantages: [
      { tag: 'Consumo mínimo', explanation: 'Inicia em ~2 segundos e usa uma fração da CPU/RAM/bateria do Docker Desktop.' },
      { tag: 'Integração nativa', explanation: 'Compartilhamento instantâneo de arquivos, rede, VPN e domínios `.orb.local`.' },
      { tag: 'Linux VMs', explanation: 'Suba instâncias Ubuntu, Debian, Arch e Fedora com um comando.' }
    ],
    examples: 'Desenvolvimento Docker no Mac, VMs Linux diárias, Testes Kubernetes locais',
    detailedExamples: [
      { title: 'Stack Dev no MacBook', description: 'Rode dezenas de containers e uma VM Arch Linux simultaneamente sem aquecer o Mac.' }
    ],
    hardwareMin: '8 GB / macOS 13+ (Apple Silicon/Intel) / 10 GB',
    hardwareRec: '16 GB+ / Apple Silicon',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores macOS',
    subcategories: ['macOS', 'Containers', 'Linux VMs', 'Moderno'],
    repoUrl: 'https://github.com/orbstack/orbstack',
    downloadUrl: 'https://orbstack.dev/',
    installCommand: 'brew install orbstack',
    implementationGuide: 'Gratuito para uso pessoal; licença paga acessível para uso comercial.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 50, personalUse: 100, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Criar VM Linux', command: 'orb create ubuntu dev-box', description: 'Provisiona VM Ubuntu em segundos.' }
    ],
    installationSteps: [
      { title: 'Instalar OrbStack', description: 'Baixe em orbstack.dev ou execute `brew install orbstack`.' }
    ]
  },
  {
    id: 'tart',
    position: 16,
    name: 'Tart (Apple Silicon CI/CD)',
    focus: 'Ferramenta CLI open-source para criar, empacotar (OCI) e executar VMs macOS e Linux em Apple Silicon usando Virtualization.Framework.',
    advantages: [
      { tag: 'Imagens em OCI', explanation: 'Faça push/pull de VMs completas diretamente em registries Docker/OCI.' },
      { tag: 'Ideal para CI/CD', explanation: 'Muito usado para runners efêmeros de macOS em GitHub Actions e Buildkite.' },
      { tag: 'Performance nativa', explanation: 'Usa diretamente a API nativa da Apple com quase zero overhead.' }
    ],
    examples: 'CI/CD iOS/macOS, Fazendas de Mac mini, Ambientes reproduzíveis',
    detailedExamples: [
      { title: 'Runners macOS Efêmeros', description: 'Clone uma imagem base macOS em segundos para cada build.' }
    ],
    hardwareMin: '8 GB / Mac Apple Silicon / 40 GB',
    hardwareRec: '16–64 GB / Mac mini/Studio M-Series',
    difficulty: 'Médio',
    targetAudience: 'Equipes Mobile/iOS e DevOps',
    subcategories: ['macOS', 'CI/CD', 'Apple Silicon', 'CLI'],
    repoUrl: 'https://github.com/openai/tart',
    downloadUrl: 'https://github.com/openai/tart/releases',
    installCommand: 'brew install openai/tools/tart',
    implementationGuide: 'Open-source e ideal para automação headless em Mac minis.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 50, personalUse: 80, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Rodar VM macOS', command: 'tart run <nome-vm>', description: 'Inicia uma VM clonada.' }
    ],
    installationSteps: [
      { title: 'Instalar via Brew', description: 'Execute `brew install openai/tools/tart`.' }
    ]
  },
  {
    id: 'lima',
    position: 17,
    name: 'Lima (Linux Virtual Machines)',
    focus: 'VMs Linux com compartilhamento automático de arquivos e port forwarding (foco em macOS e suporte Linux). Base do Colima e Rancher Desktop.',
    advantages: [
      { tag: 'Templates prontos', explanation: 'Suporte a containerd, Docker, Podman, k3s e diversas distros.' },
      { tag: 'Open Source CNCF', explanation: 'Projeto comunitário sólido sem bloqueios comerciais.' },
      { tag: 'Múltiplos backends', explanation: 'Suporta Apple Virtualization.framework (vz) e QEMU.' }
    ],
    examples: 'Docker/Podman grátis no Mac, Desenvolvimento Linux isolado',
    detailedExamples: [
      { title: 'Alternativa Livre ao Docker Desktop', description: 'Suba uma VM Linux com nerdctl/containerd ou Docker em segundos.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 15 GB',
    hardwareRec: '16 GB / 4+ núcleos / SSD',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores CLI e DevOps',
    subcategories: ['macOS', 'Linux', 'CLI', 'Open Source'],
    repoUrl: 'https://github.com/lima-vm/lima',
    downloadUrl: 'https://lima-vm.io/',
    installCommand: 'brew install lima && limactl start',
    implementationGuide: 'Grátis (Apache 2.0) e base confiável para várias ferramentas modernas de container.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 60, personalUse: 95, edgeComputing: 20 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Iniciar VM padrão', command: 'limactl start', description: 'Cria e inicia VM Linux.' },
      { title: 'Acessar Shell', command: 'lima', description: 'Entra diretamente na VM.' }
    ],
    installationSteps: [
      { title: 'Instalar Lima', description: 'Use `brew install lima` ou baixe nos releases.' }
    ]
  },
  {
    id: 'colima',
    position: 18,
    name: 'Colima',
    focus: 'Runtimes de containers (Docker, Containerd, Incus) com setup mínimo no macOS e Linux usando Lima por baixo dos panos.',
    advantages: [
      { tag: 'Um comando', explanation: '`colima start` já sobe Docker + VM configurada com zero burocracia.' },
      { tag: 'Suporte Kubernetes', explanation: 'Ative cluster k3s local facilmente com a flag `--kubernetes`.' },
      { tag: '100% Open Source', explanation: 'Substituto gratuito e leve ao Docker Desktop.' }
    ],
    examples: 'Docker local no Mac, Kubernetes de desenvolvimento',
    detailedExamples: [
      { title: 'Docker + k3s Rápido', description: 'Rode `colima start --cpu 4 --memory 8 --kubernetes`.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 15 GB',
    hardwareRec: '16 GB / 4 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Backend e DevOps',
    subcategories: ['macOS', 'Containers', 'Lima', 'Open Source'],
    repoUrl: 'https://github.com/abiosoft/colima',
    downloadUrl: 'https://colima.run/',
    installCommand: 'brew install colima && colima start',
    implementationGuide: 'Combina bem com `docker` CLI e `docker compose` instalados via Homebrew.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 40, personalUse: 98, edgeComputing: 20 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Iniciar com recursos', command: 'colima start --cpu 4 --memory 8', description: 'Inicia VM Docker com 4 vCPUs e 8 GB.' }
    ],
    installationSteps: [
      { title: 'Instalar Colima', description: 'Execute `brew install colima` e depois `colima start`.' }
    ]
  },
  {
    id: 'multipass',
    position: 19,
    name: 'Canonical Multipass',
    focus: 'Mini-cloud Ubuntu instantânea para Windows, macOS e Linux — cria VMs limpas em segundos com suporte a cloud-init.',
    advantages: [
      { tag: 'Velocidade', explanation: 'Sobe uma VM Ubuntu fresca em menos de 30 segundos.' },
      { tag: 'Cloud-init nativo', explanation: 'Automatize instalação de pacotes e chaves SSH no boot.' },
      { tag: 'Multiplataforma', explanation: 'Usa Hyper-V/VirtualBox (Win), Virtualization.framework (Mac) e KVM (Linux).' }
    ],
    examples: 'Testes rápidos Ubuntu, Prototipagem cloud-init, MicroK8s local',
    detailedExamples: [
      { title: 'Sandbox Ubuntu Instantânea', description: 'Suba e descarte VMs isoladas sem baixar ISOs manualmente.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 10 GB',
    hardwareRec: '16 GB / 4 núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores e Entusiastas Ubuntu',
    subcategories: ['Desktop', 'Ubuntu', 'CLI', 'Open Source'],
    repoUrl: 'https://github.com/canonical/multipass',
    downloadUrl: 'https://multipass.run/',
    installCommand: 'sudo snap install multipass',
    implementationGuide: 'Disponível via Snap, Homebrew, Winget ou instaladores diretos.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 60, personalUse: 95, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Criar VM Ubuntu', command: 'multipass launch --name dev-vm --cpus 2 --memory 4G', description: 'Baixa e inicia VM Ubuntu.' }
    ],
    installationSteps: [
      { title: 'Instalar Multipass', description: 'Baixe em multipass.run ou use `snap install multipass`.' }
    ]
  },
  {
    id: 'vagrant',
    position: 20,
    name: 'HashiCorp Vagrant',
    focus: 'Ferramenta clássica de IaC para criar e compartilhar ambientes de desenvolvimento em VMs reproduzíveis via `Vagrantfile`.',
    advantages: [
      { tag: 'Reprodutibilidade', explanation: 'Mesmo ambiente para toda a equipe definido em código.' },
      { tag: 'Multi-provider', explanation: 'Funciona com VirtualBox, VMware, Hyper-V, libvirt/KVM e Docker.' },
      { tag: 'Provisioners', explanation: 'Integra diretamente com Ansible, Shell, Chef e Puppet.' }
    ],
    examples: 'Onboarding de devs, Laboratórios Ansible/Kubernetes multi-nó',
    detailedExamples: [
      { title: 'Lab Multi-Máquina', description: 'Defina 3 nós Linux conectados em rede privada em um único Vagrantfile.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 15 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / SSD',
    difficulty: 'Médio',
    targetAudience: 'DevOps, QA e Desenvolvedores',
    subcategories: ['IaC', 'CLI', 'Lab', 'Multi-provider'],
    repoUrl: 'https://github.com/hashicorp/vagrant',
    downloadUrl: 'https://developer.hashicorp.com/vagrant/install',
    installCommand: 'brew install hashicorp/tap/vagrant',
    implementationGuide: 'Exige um provider instalado (VirtualBox, libvirt, Hyper-V ou VMware Workstation).',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 60, personalUse: 90, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Depende do provider', efficiency: 'Média' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Subir ambiente', command: 'vagrant up', description: 'Cria e provisiona as VMs do Vagrantfile.' },
      { title: 'Acessar SSH', command: 'vagrant ssh', description: 'Conecta na VM principal.' }
    ],
    installationSteps: [
      { title: 'Instalar Vagrant', description: 'Baixe em developer.hashicorp.com/vagrant/install.' },
      { title: 'Inicializar projeto', description: 'Execute `vagrant init` e `vagrant up`.' }
    ]
  },
  {
    id: 'cloud-hypervisor',
    position: 21,
    name: 'Cloud Hypervisor (Rust)',
    focus: 'Monitor de máquinas virtuais (VMM) moderno escrito em Rust focado em cargas cloud, rodando sobre KVM (Linux) e MSHV (Microsoft).',
    advantages: [
      { tag: 'Memória segura (Rust)', explanation: 'Menor superfície de ataque que QEMU legado.' },
      { tag: 'Hotplug & Virtio-fs', explanation: 'Suporta hotplug de CPU/RAM, VFIO/GPU e dispositivos modernos virtio.' },
      { tag: 'Binário leve', explanation: 'Execução estática rápida para x86_64 e AArch64.' }
    ],
    examples: 'Provedores de nuvem, Kata Containers, Edge computing seguro',
    detailedExamples: [
      { title: 'Backend Moderno para Kata', description: 'Combina isolamento de VM com velocidade próxima à de containers.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 2 GB',
    hardwareRec: '8 GB / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros de Infraestrutura Cloud e Kernel',
    subcategories: ['MicroVM', 'Rust', 'KVM', 'Moderno'],
    repoUrl: 'https://github.com/cloud-hypervisor/cloud-hypervisor',
    downloadUrl: 'https://github.com/cloud-hypervisor/cloud-hypervisor/releases',
    installCommand: 'curl -sSfL https://github.com/cloud-hypervisor/cloud-hypervisor/releases/latest',
    implementationGuide: 'Alternativa moderna ao QEMU quando não há necessidade de emular hardware legado.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 80, personalUse: 35, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Iniciar VM', command: './cloud-hypervisor --kernel ./vmlinux --disk path=disk.raw --cpus boot=2 --memory size=1024M', description: 'Lança VM diretamente.' }
    ],
    installationSteps: [
      { title: 'Baixar binário estático', description: 'Obtenha `cloud-hypervisor-static` nos releases do GitHub.' }
    ]
  },
  {
    id: 'kata-containers',
    position: 22,
    name: 'Kata Containers',
    focus: 'Runtime open-source que executa containers dentro de microVMs leves, unindo a experiência Docker/K8s ao isolamento de hardware.',
    advantages: [
      { tag: 'Isolamento forte', explanation: 'Cada Pod/container roda em seu próprio kernel isolado via VM.' },
      { tag: 'Multi-hypervisor', explanation: 'Funciona com QEMU, Cloud Hypervisor, Firecracker e Dragonball.' },
      { tag: 'Integração K8s/containerd', explanation: 'Basta selecionar o `RuntimeClass: kata` no manifesto Kubernetes.' }
    ],
    examples: 'Multi-tenant SaaS, Sandboxes de código/agentes de IA, Workloads zero-trust',
    detailedExamples: [
      { title: 'Sandbox para Agentes IA', description: 'Execute código gerado por LLMs em containers com isolamento real de kernel.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 10 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Equipes de Segurança, Kubernetes e Cloud',
    subcategories: ['MicroVM', 'Containers', 'Segurança', 'Kubernetes'],
    repoUrl: 'https://github.com/kata-containers/kata-containers',
    downloadUrl: 'https://github.com/kata-containers/kata-containers/releases',
    installCommand: 'kubectl apply -f kata-runtimeclass.yaml',
    implementationGuide: 'Altamente recomendado para ambientes multi-tenant e execução segura de código não confiável.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 70, personalUse: 40, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Checar ambiente', command: 'kata-runtime check', description: 'Valida suporte de virtualização no host.' }
    ],
    installationSteps: [
      { title: 'Instalar pacotes', description: 'Baixe dos releases ou via package manager e configure no containerd.' }
    ]
  },
  {
    id: 'talos-linux',
    position: 23,
    name: 'Talos Linux (para Clusters K8s / KubeVirt)',
    focus: 'SO Linux imutável, minimalista e sem SSH desenhado exclusivamente para clusters Kubernetes e VMs via KubeVirt.',
    advantages: [
      { tag: 'Superfície mínima', explanation: 'Sem shell nem SSH: toda administração ocorre via API gRPC autenticada (mTLS).' },
      { tag: 'Atualizações atômicas', explanation: 'SO e Kubernetes atualizam de forma segura e declarativa.' },
      { tag: 'Image Factory', explanation: 'Gere ISOs personalizadas com extensões (NVIDIA, iSCSI, Tailscale, Longhorn).' }
    ],
    examples: 'Clusters Kubernetes bare-metal, Homelabs modernos, Edge industrial',
    detailedExamples: [
      { title: 'Cluster K8s + VMs Imutável', description: 'Combine Talos Linux + KubeVirt/Longhorn para substituir pilhas tradicionais.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 10 GB',
    hardwareRec: '16–64 GB / 4+ núcleos / NVMe',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros K8s, SREs e Homelabbers avançados',
    subcategories: ['Kubernetes', 'Imutável', 'Bare-metal', 'Moderno'],
    repoUrl: 'https://github.com/siderolabs/talos',
    downloadUrl: 'https://factory.talos.dev/',
    installCommand: 'brew install siderolabs/tap/talosctl',
    implementationGuide: 'Gere sua ISO sob medida em factory.talos.dev com os drivers necessários.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 60, personalUse: 90, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Dashboard em tempo real', command: 'talosctl dashboard -n <node-ip>', description: 'Monitora o nó Talos.' }
    ],
    installationSteps: [
      { title: 'Gerar ISO', description: 'Use factory.talos.dev para baixar a imagem customizada.' },
      { title: 'Bootstrap', description: 'Aplique a config declarativa com `talosctl apply-config`.' }
    ]
  },
  {
    id: 'openshift-virtualization',
    position: 24,
    name: 'OpenShift Virtualization / OKD',
    focus: 'Plataforma enterprise da Red Hat (e edição comunitária OKD) para migrar e operar VMs lado a lado com containers no OpenShift.',
    advantages: [
      { tag: 'Migração VMware guiada', explanation: 'Toolkit MTA/MTV para migração em lote de ESXi para OpenShift.' },
      { tag: 'Suporte Red Hat', explanation: 'Ciclo de vida corporativo com segurança SELinux e certificação.' },
      { tag: 'OKD comunitário', explanation: 'Alternativa open-source gratuita baseada nos mesmos componentes.' }
    ],
    examples: 'Grandes bancos, Telecom, Modernização de aplicações enterprise',
    detailedExamples: [
      { title: 'Data Center Híbrido Red Hat', description: 'Unifique equipes de infra tradicional e DevOps em um só console.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / 120 GB (SNO)',
    hardwareRec: '128 GB+ / Multi-nó / Storage CSI',
    difficulty: 'Muito Difícil',
    targetAudience: 'Empresas Enterprise e Arquitetos Red Hat',
    subcategories: ['Kubernetes', 'Enterprise', 'KubeVirt', 'Híbrido'],
    repoUrl: 'https://github.com/okd-project/okd',
    downloadUrl: 'https://okd.io/',
    implementationGuide: 'Para testes corporativos acesse access.redhat.com; para versão comunitária use okd.io.',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 40, personalUse: 25, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Listar VMs (oc)', command: 'oc get vms -A', description: 'Lista VMs via CLI OpenShift.' }
    ],
    installationSteps: [
      { title: 'Baixar instalador', description: 'Obtenha `openshift-install` em okd.io ou Red Hat Console.' }
    ]
  },
  {
    id: 'ovirt',
    position: 25,
    name: 'oVirt',
    focus: 'Plataforma clássica open-source de virtualização enterprise baseada em KVM e libvirt (upstream do antigo Red Hat Virtualization).',
    advantages: [
      { tag: 'Gestão centralizada', explanation: 'Interface web robusta para clusters, pools de storage e redes.' },
      { tag: 'Alta disponibilidade', explanation: 'Live migration, failover e integração com Gluster/NFS/iSCSI.' },
      { tag: 'Gratuito & Open Source', explanation: 'Sem travas de licença por socket ou core.' }
    ],
    examples: 'Clusters KVM corporativos, Laboratórios acadêmicos, Legado RHV',
    detailedExamples: [
      { title: 'Data Center KVM Clássico', description: 'Gerencie dezenas de hosts Enterprise Linux em console único.' }
    ],
    hardwareMin: '16 GB / 4 núcleos / 60 GB',
    hardwareRec: '64 GB+ / 8+ núcleos / SAN ou NFS',
    difficulty: 'Difícil',
    targetAudience: 'SysAdmins Linux e Data Centers',
    subcategories: ['Bare-metal', 'KVM', 'Enterprise', 'Clássico'],
    repoUrl: 'https://github.com/oVirt',
    downloadUrl: 'https://www.ovirt.org/download/',
    implementationGuide: 'Embora o RHV tenha migrado para OpenShift Virtualization, o projeto oVirt continua mantido pela comunidade.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 50, personalUse: 35, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Status Hosted Engine', command: 'hosted-engine --vm-status', description: 'Mostra saúde do motor oVirt.' }
    ],
    installationSteps: [
      { title: 'Baixar oVirt Node ISO', description: 'Acesse ovirt.org/download ou resources.ovirt.org.' }
    ]
  },
  {
    id: 'opennebula',
    position: 26,
    name: 'OpenNebula',
    focus: 'Plataforma leve e flexível de nuvem privada e edge que gerencia KVM, LXC, Firecracker e clusters Kubernetes em um só painel.',
    advantages: [
      { tag: 'Mais simples que OpenStack', explanation: 'Curva de aprendizado muito menor mantendo recursos de nuvem privada.' },
      { tag: 'Multi-tecnologia', explanation: 'Suporta VMs KVM, microVMs Firecracker e containers LXC.' },
      { tag: 'Sunstone Web UI', explanation: 'Interface completa de autoatendimento e multi-tenancy.' }
    ],
    examples: 'Nuvens privadas SMB, Provedores VPS, Edge clusters distribuídos',
    detailedExamples: [
      { title: 'Mini-Cloud Privada', description: 'Teste rapidamente em um único servidor com o instalador automatizado miniONE.' }
    ],
    hardwareMin: '8 GB / 4 núcleos / 50 GB',
    hardwareRec: '32 GB+ / 8+ núcleos / SSD NVMe',
    difficulty: 'Médio',
    targetAudience: 'Provedores, Empresas e Arquitetos Cloud',
    subcategories: ['Cloud', 'KVM', 'Firecracker', 'Edge'],
    repoUrl: 'https://github.com/OpenNebula/one',
    downloadUrl: 'https://opennebula.io/',
    installCommand: 'curl -sSfL https://opennebula.io/',
    implementationGuide: 'Excelente meio-termo entre Proxmox VE (mais simples) e OpenStack (mais complexo).',
    applicabilityMetrics: { enterpriseReady: 93, researchFocus: 70, personalUse: 60, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar hosts', command: 'onehost list', description: 'Exibe nós computacionais registrados.' },
      { title: 'Listar VMs', command: 'onevm list', description: 'Mostra VMs ativas na nuvem.' }
    ],
    installationSteps: [
      { title: 'Instalar com miniONE', description: 'Use o guia oficial em opennebula.io para deploy rápido.' }
    ]
  },
  {
    id: 'cloudstack',
    position: 27,
    name: 'Apache CloudStack',
    focus: 'Plataforma IaaS open-source madura e escalável para gerenciar grandes parques KVM, VMware, XCP-ng/XenServer e Hyper-V.',
    advantages: [
      { tag: 'Multi-hypervisor real', explanation: 'Administre KVM, XCP-ng e VMware no mesmo portal.' },
      { tag: 'Arquitetura enxuta', explanation: 'Operação bem mais simples e previsível que OpenStack em escala média.' },
      { tag: 'Pronto para provedores', explanation: 'Multi-tenancy, VPCs virtuais, autoatendimento e billing API.' }
    ],
    examples: 'Provedores IaaS/VPS, Data centers corporativos, Alternativa ao vCloud',
    detailedExamples: [
      { title: 'Nuvem Multi-Tenancy', description: 'Ofereça redes isoladas, load balancers e templates de VM por cliente.' }
    ],
    hardwareMin: '8 GB / 4 núcleos / 60 GB',
    hardwareRec: '64 GB+ / Multi-nó / Storage NFS/Ceph',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Provedores Cloud e Equipes de Infraestrutura',
    subcategories: ['Cloud', 'IaaS', 'Multi-hypervisor', 'Apache'],
    repoUrl: 'https://github.com/apache/cloudstack',
    downloadUrl: 'https://cloudstack.apache.org/downloads.html',
    implementationGuide: 'Licença Apache 2.0 com pacotes RPM/APT oficiais em download.cloudstack.org.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 50, personalUse: 30, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'CLI CloudMonkey', command: 'cmk list virtualmachines', description: 'Gerencia instâncias via CLI.' }
    ],
    installationSteps: [
      { title: 'Download pacotes', description: 'Acesse cloudstack.apache.org/downloads.html.' }
    ]
  },
  {
    id: 'lxd',
    position: 28,
    name: 'Canonical LXD',
    focus: 'Hipervisor de containers de sistema e VMs KVM mantido pela Canonical com forte integração ao ecossistema Ubuntu e Snap.',
    advantages: [
      { tag: 'UI web integrada', explanation: 'Painel gráfico oficial para gestão de instâncias, snapshots e redes.' },
      { tag: 'Clusters & OVN', explanation: 'Redes virtuais definidas por software e integração Juju/MAAS.' },
      { tag: 'Suporte corporativo', explanation: 'Disponível dentro da assinatura Ubuntu Pro.' }
    ],
    examples: 'Infraestrutura Ubuntu corporativa, Ambientes CI/CD, Clusters locais',
    detailedExamples: [
      { title: 'Nuvem de Containers Ubuntu', description: 'Instale via Snap em minutos e gerencie via web UI.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 15 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / ZFS SSD',
    difficulty: 'Médio',
    targetAudience: 'Admins Ubuntu e Empresas',
    subcategories: ['Containers', 'KVM', 'Ubuntu', 'Canonical'],
    repoUrl: 'https://github.com/canonical/lxd',
    downloadUrl: 'https://canonical.com/lxd',
    installCommand: 'sudo snap install lxd && sudo lxd init',
    implementationGuide: 'Para alternativa 100% comunitária sob Apache 2.0, prefira o fork Incus.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 50, personalUse: 80, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar instâncias', command: 'lxc list', description: 'Exibe containers e VMs LXD.' }
    ],
    installationSteps: [
      { title: 'Instalar via Snap', description: 'Execute `sudo snap install lxd` e `sudo lxd init`.' }
    ]
  },
  {
    id: 'bhyve',
    position: 29,
    name: 'FreeBSD bhyve',
    focus: 'Hipervisor leve com licença BSD integrado nativamente ao FreeBSD, ideal para rodar Linux, Windows e BSD com ZFS.',
    advantages: [
      { tag: 'Código enxuto', explanation: 'Baixíssima complexidade e forte isolamento de segurança.' },
      { tag: 'Integração ZFS', explanation: 'Snapshots, clones e replicação instantânea de discos de VM.' },
      { tag: 'vm-bhyve CLI', explanation: 'Ferramenta intuitiva que simplifica toda a gestão e redes bridge.' }
    ],
    examples: 'Servidores FreeBSD, Firewalls/NAS com ZFS, Pesquisa em sistemas',
    detailedExamples: [
      { title: 'Host FreeBSD + ZFS + bhyve', description: 'Execute VMs Linux e Windows sobre armazenamento ZFS resiliente.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 16 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / ZFS Mirror',
    difficulty: 'Difícil',
    targetAudience: 'Admins BSD e Engenheiros de Sistemas',
    subcategories: ['BSD', 'ZFS', 'Hypervisor', 'Leve'],
    repoUrl: 'https://github.com/churchers/vm-bhyve',
    downloadUrl: 'https://bhyve.org/',
    installCommand: 'pkg install vm-bhyve grub2-bhyve bhyve-firmware',
    implementationGuide: 'Já vem incluso no sistema base do FreeBSD; instale `vm-bhyve` para facilitar o uso diário.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 85, personalUse: 70, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'vm list', description: 'Mostra VMs gerenciadas pelo vm-bhyve.' }
    ],
    installationSteps: [
      { title: 'Instalar FreeBSD', description: 'Obtenha em freebsd.org e habilite o módulo `vmm`.' },
      { title: 'Configurar vm-bhyve', description: 'Instale via `pkg install vm-bhyve`.' }
    ]
  },
  {
    id: 'smartos',
    position: 30,
    name: 'SmartOS (Triton DataCenter)',
    focus: 'SO hipervisor live-boot baseado em illumos (OpenSolaris) com ZFS, DTrace, Zones nativas, KVM e bhyve.',
    advantages: [
      { tag: 'Live OS imutável', explanation: 'Inicializa diretamente em RAM (USB/PXE); discos são 100% para dados e VMs.' },
      { tag: 'Zones + bhyve', explanation: 'Isolamento histórico estilo Solaris combinado a VMs modernas bhyve.' },
      { tag: 'DTrace', explanation: 'Observabilidade de baixo nível incomparável para diagnóstico de performance.' }
    ],
    examples: 'Infraestrutura ZFS crítica, Provedores Triton, Pesquisa em SO',
    detailedExamples: [
      { title: 'Nó Live-Boot ZFS', description: 'Atualizações instantâneas trocando apenas a imagem de boot.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / Disco dedicado para zpool',
    hardwareRec: '32 GB+ / 8+ núcleos / All-Flash ZFS',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Infraestrutura e Entusiastas illumos/ZFS',
    subcategories: ['illumos', 'ZFS', 'Zones', 'bhyve'],
    repoUrl: 'https://github.com/TritonDataCenter/smartos-live',
    downloadUrl: 'https://wiki.smartos.org/download-smartos/',
    implementationGuide: 'Clássico respeitado pela robustez de ZFS, Crossbow (rede) e DTrace.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 90, personalUse: 50, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar instâncias', command: 'vmadm list', description: 'Lista Zones, KVM e VMs bhyve.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem USB/ISO', description: 'Obtenha em wiki.smartos.org/download-smartos/.' }
    ]
  },
  {
    id: 'openvz-virtuozzo',
    position: 31,
    name: 'OpenVZ / Virtuozzo Hybrid Server',
    focus: 'Tecnologia clássica pioneira em virtualização de containers Linux e híbrida (containers + VMs KVM) usada amplamente em hospedagem VPS.',
    advantages: [
      { tag: 'Alta densidade', explanation: 'Permite centenas de VPS leves com overcommit inteligente.' },
      { tag: 'Live Migration', explanation: 'Migração de containers entre servidores sem downtime (CRIU).' },
      { tag: 'Híbrido KVM', explanation: 'Suporta tanto containers OpenVZ quanto VMs completas.' }
    ],
    examples: 'Provedores de hospedagem VPS, Ambientes legados Linux',
    detailedExamples: [
      { title: 'Nó VPS de Alta Densidade', description: 'Maximiza aproveitamento de RAM e CPU para revendedores e ISPs.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '64 GB+ / Multi-core / SSD RAID',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Provedores de Hosting e ISPs',
    subcategories: ['Containers', 'VPS', 'Clássico', 'Híbrido'],
    repoUrl: 'https://github.com/OpenVZ',
    downloadUrl: 'https://openvz.org/',
    implementationGuide: 'OpenVZ é open-source; Virtuozzo oferece edição comercial com HCI e suporte 24/7.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 30, personalUse: 40, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar instâncias', command: 'prlctl list -a', description: 'Exibe containers e VMs OpenVZ/Virtuozzo.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO OpenVZ', description: 'Acesse openvz.org ou download.openvz.org.' }
    ]
  },
  {
    id: 'vergeos',
    position: 32,
    name: 'VergeOS (VergeIO)',
    focus: 'Sistema operacional de virtualização "ultra-convergente" proprietário que integra computação, rede SDN e storage em uma única camada.',
    advantages: [
      { tag: 'Sem storage controller VM', explanation: 'Elimina sobrecarga de CVMs dedicadas e simplifica upgrades.' },
      { tag: 'Virtual Data Centers', explanation: 'Crie ambientes multi-tenant aninhados com snapshotting global.' },
      { tag: 'Alternativa VMware', explanation: 'Forte foco em migração rápida e redução de custo operacional.' }
    ],
    examples: 'MSPs, Empresas médias/grandes, Substituição de VCF/vSAN',
    detailedExamples: [
      { title: 'Multi-Tenancy Nativo', description: 'Entregue data centers virtuais completos e isolados por cliente ou departamento.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD',
    hardwareRec: '128 GB+ / Cluster NVMe 10GbE+',
    difficulty: 'Médio',
    targetAudience: 'Empresas e MSPs',
    subcategories: ['HCI', 'SDN', 'Enterprise', 'Pago'],
    repoUrl: 'https://www.verge.io/',
    downloadUrl: 'https://www.verge.io/',
    implementationGuide: 'Software comercial com avaliação/demo direta pelo site da VergeIO.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 20, personalUse: 15, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal Web VergeOS', description: 'A administração ocorre integralmente via interface web.', command: 'open https://www.verge.io/' }
    ],
    installationSteps: [
      { title: 'Solicitar ISO / Trial', description: 'Acesse verge.io para obter a licença de avaliação.' }
    ]
  },
  {
    id: 'scale-hypercore',
    position: 33,
    name: 'Scale Computing HyperCore',
    focus: 'Plataforma HCI autônoma e simplificada baseada em KVM, amplamente adotada em edge, varejo e SMBs fugindo de custos do VMware.',
    advantages: [
      { tag: 'Simplicidade extrema', explanation: 'Projetada para rodar sem especialistas dedicados em storage.' },
      { tag: 'Edge & Varejo', explanation: 'Gestão central de frotas com milhares de pequenos clusters remotos.' },
      { tag: 'Self-healing', explanation: 'Failover automático e detecção proativa de falhas de disco.' }
    ],
    examples: 'Lojas/filiais, Indústria 4.0, SMBs substituindo ESXi',
    detailedExamples: [
      { title: 'Cluster Edge 3 Nós', description: 'Gerenciamento unificado em nuvem através do Scale Computing Fleet Manager.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD',
    hardwareRec: '64–128 GB+ / Cluster 3 nós NVMe',
    difficulty: 'Fácil',
    targetAudience: 'SMBs, Edge Corporativo e Varejo',
    subcategories: ['HCI', 'Edge', 'KVM', 'Pago'],
    repoUrl: 'https://www.scalecomputing.com/products/hypercore',
    downloadUrl: 'https://www.scalecomputing.com/products/hypercore',
    implementationGuide: 'Comercial (software ou appliances); forte alternativa turnkey ao vSphere Essentials.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 15, personalUse: 15, edgeComputing: 98 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Documentação Oficial', description: 'Consulte portal de implantação HyperCore.', command: 'open https://www.scalecomputing.com/' }
    ],
    installationSteps: [
      { title: 'Contatar avaliação', description: 'Solicite demonstração ou imagem via scalecomputing.com.' }
    ]
  },
  {
    id: 'hpe-vm-essentials',
    position: 34,
    name: 'HPE VM Essentials',
    focus: 'Plataforma de virtualização da HPE (base KVM / Morpheus) com licenciamento por socket para preencher a lacuna deixada pelo VMware.',
    advantages: [
      { tag: 'Licença por socket', explanation: 'Previsibilidade de custos sem cobrança abusiva por core.' },
      { tag: 'Hardware HPE otimizado', explanation: 'Integração direta com servidores ProLiant, Alletra e SimpliVity.' },
      { tag: 'Gestão unificada', explanation: 'Permite gerenciar tanto clusters VM Essentials quanto hosts ESXi existentes.' }
    ],
    examples: 'Empresas usuárias de HPE ProLiant, Transição gradual de VMware',
    detailedExamples: [
      { title: 'Substituição Gradual de ESXi', description: 'Opere ambos os hipervisores lado a lado durante a migração.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD',
    hardwareRec: '128 GB+ / Servidores HPE ProLiant',
    difficulty: 'Médio',
    targetAudience: 'Empresas Mid-Market e Enterprise HPE',
    subcategories: ['Enterprise', 'KVM', 'HPE', 'Pago'],
    repoUrl: 'https://www.hpe.com/',
    downloadUrl: 'https://www.hpe.com/us/en/solutions/vm-essentials.html',
    implementationGuide: 'Assinatura comercial HPE (per-socket); ótima opção se o parque já for ProLiant/Alletra.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 15, personalUse: 10, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal HPE VM Essentials', description: 'Página oficial de especificação e trial.', command: 'open https://www.hpe.com/us/en/solutions/vm-essentials.html' }
    ],
    installationSteps: [
      { title: 'Obter licença', description: 'Solicite avaliação através do portal HPE GreenLake / VM Essentials.' }
    ]
  },
  {
    id: 'truenas-scale-virt',
    position: 35,
    name: 'TrueNAS SCALE (Incus / KVM)',
    focus: 'Sistema de armazenamento ZFS enterprise que também integra virtualização KVM/Incus e aplicativos Docker em um único servidor.',
    advantages: [
      { tag: 'ZFS de referência', explanation: 'Snapshots, scrub, replicação e integridade bit-a-bit nativa.' },
      { tag: 'VMs + Apps juntos', explanation: 'Rode VMs, containers de sistema e apps Docker com interface moderna.' },
      { tag: 'Community grátis', explanation: 'Excelente para homelabs que precisam unir NAS + virtualização.' }
    ],
    examples: 'Homelab NAS + VMs, Storage SMB, Backups centralizados',
    detailedExamples: [
      { title: 'Servidor Tudo-em-Um', description: 'Centralize arquivos SMB/NFS, backups Immich/Nextcloud e VMs em um box ZFS.' }
    ],
    hardwareMin: '8 GB / 2 núcleos / 16 GB boot + discos dados',
    hardwareRec: '32–64 GB+ ECC / 4+ núcleos / NVMe + HDDs ZFS',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers, Criadores e SMBs',
    subcategories: ['NAS', 'ZFS', 'Incus', 'KVM'],
    repoUrl: 'https://github.com/truenas/middleware',
    downloadUrl: 'https://www.truenas.com/download-truenas-scale/',
    implementationGuide: 'Gratuito (Community Edition); suporta passthrough de HBA/GPU e VLANs.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 40, personalUse: 98, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status ZFS', command: 'zpool status', description: 'Verifica integridade dos pools ZFS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO', description: 'Acesse truenas.com/download-truenas-scale/.' },
      { title: 'Instalar & criar pool', description: 'Configure o pool ZFS e ative Apps / Instances.' }
    ]
  },
  {
    id: 'unraid-virt',
    position: 36,
    name: 'Unraid OS (KVM + Docker)',
    focus: 'SO homelab consagrado para NAS flexível (discos de tamanhos mistos), VMs KVM com GPU passthrough fácil e loja de apps Docker.',
    advantages: [
      { tag: 'Discos mistos', explanation: 'Adicione HDDs de capacidades diferentes com paridade facilmente.' },
      { tag: 'GPU Passthrough fácil', explanation: 'Interface amigável para dedicar GPUs RTX/AMD a VMs Windows ou IA.' },
      { tag: 'Community Apps', explanation: 'Milhares de templates Docker prontos em 1 clique.' }
    ],
    examples: 'Media Server + Gaming VM, Homelab de IA local, NAS doméstico',
    detailedExamples: [
      { title: 'PC Único Multi-Função', description: 'Rode NAS Plex/Jellyfin, servidor Docker e VM gamer com GPU dedicada.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / Pendrive USB + discos',
    hardwareRec: '32–64 GB / 8+ núcleos / NVMe cache + GPUs',
    difficulty: 'Fácil',
    targetAudience: 'Homelabbers, Entusiastas e Criadores',
    subcategories: ['NAS', 'KVM', 'Docker', 'Pago'],
    repoUrl: 'https://unraid.net/',
    downloadUrl: 'https://unraid.net/download',
    implementationGuide: 'Licença paga acessível com 30 dias de teste gratuito completo.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 40, personalUse: 100, edgeComputing: 30 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'virsh list --all', description: 'Unraid usa libvirt/KVM sob a UI web.' }
    ],
    installationSteps: [
      { title: 'Unraid USB Creator', description: 'Baixe o criador oficial em unraid.net/download.' }
    ]
  },
  {
    id: 'ganeti',
    position: 37,
    name: 'Ganeti (Google)',
    focus: 'Gerenciador clássico de cluster de VMs baseado em KVM/Xen com foco em automação e replicação DRBD.',
    advantages: [
      { tag: 'Alta Disponibilidade', explanation: 'Replicação síncrona/assíncrona de discos via DRBD.' },
      { tag: 'Escalabilidade', explanation: 'Criado pelo Google para gerenciar centenas/milhares de VMs Linux.' },
      { tag: 'Open Source', explanation: 'Estável e leve para SREs confortáveis em linha de comando.' }
    ],
    examples: 'Clusters acadêmicos, Infraestrutura privada SRE, Ambientes de pesquisa',
    detailedExamples: [
      { title: 'Cluster Privado Automatizado', description: 'Provisionamento em lote e failover transparente entre hosts.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 40 GB',
    hardwareRec: '32 GB+ / 8+ núcleos / 200 GB+ SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Infraestrutura e SREs',
    subcategories: ['Cluster', 'KVM', 'Automação', 'Clássico'],
    repoUrl: 'https://github.com/ganeti/ganeti',
    downloadUrl: 'https://github.com/ganeti/ganeti/releases',
    implementationGuide: 'Clássico robusto para ambientes 100% automatizados via CLI/API.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 70, personalUse: 20, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (Cluster)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Verificar Cluster', command: 'gnt-cluster verify', description: 'Checa integridade dos nós.' },
      { title: 'Listar Instâncias', command: 'gnt-instance list', description: 'Mostra VMs do cluster.' }
    ],
    installationSteps: [
      { title: 'Preparar nós Debian/Ubuntu', description: 'Instale pacotes Ganeti + KVM/DRBD.' },
      { title: 'Inicializar cluster', description: 'Execute `gnt-cluster init`.' }
    ]
  },
  {
    id: 'openstack',
    position: 38,
    name: 'OpenStack',
    focus: 'O sistema operacional open-source para grandes nuvens privadas e públicas, orquestrando computação, rede e armazenamento.',
    advantages: [
      { tag: 'Nuvem completa', explanation: 'Nova, Neutron, Cinder, Glance, Keystone e Horizon.' },
      { tag: 'Modularidade total', explanation: 'Escala de pequenos clusters Kolla-Ansible até data centers de telecom.' },
      { tag: 'Padrão aberto IaaS', explanation: 'Base de dezenas de provedores soberanos e alternativos à AWS.' }
    ],
    examples: 'Nuvens Públicas, Telecomunicações, Nuvens Privadas Corporativas',
    detailedExamples: [
      { title: 'Nuvem Privada com Kolla-Ansible', description: 'Implante serviços OpenStack containerizados em cluster Linux.' }
    ],
    hardwareMin: '16 GB / 4 núcleos / 100 GB (All-in-one)',
    hardwareRec: '128 GB+ / 16+ núcleos / Multi-nó Ceph',
    difficulty: 'Muito Difícil',
    targetAudience: 'Arquitetos de Nuvem e Equipes Telecom/Enterprise',
    subcategories: ['Cloud', 'IaaS', 'Enterprise', 'KVM'],
    repoUrl: 'https://github.com/openstack',
    downloadUrl: 'https://www.openstack.org/software/',
    implementationGuide: 'Para testes use DevStack; para produção prefira Kolla-Ansible, Kayobe ou Sunbeam (Canonical).',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 80, personalUse: 15, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Variável', efficiency: 'Escalável' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'openstack server list', description: 'Lista instâncias no OpenStack.' },
      { title: 'Listar Serviços', command: 'openstack service list', description: 'Verifica saúde da nuvem.' }
    ],
    installationSteps: [
      { title: 'Escolher deploy', description: 'DevStack (lab), Sunbeam (rápido) ou Kolla-Ansible (produção).' }
    ]
  },
  {
    id: 'firecracker',
    position: 39,
    name: 'Firecracker (AWS)',
    focus: 'MicroVMs ultra-rápidas e seguras em Rust sobre KVM, motor por trás de AWS Lambda, Fargate e sandboxes modernos de IA.',
    advantages: [
      { tag: 'Boot < 125ms', explanation: 'Inicialização instantânea com overhead de apenas ~5 MB de RAM por microVM.' },
      { tag: 'Isolamento KVM', explanation: 'Segurança de hardware ideal para código não confiável e multi-tenancy.' },
      { tag: 'API REST minimalista', explanation: 'Fácil orquestração em plataformas serverless e agentes de código.' }
    ],
    examples: 'Serverless (Lambda/Fargate), Sandboxes para agentes IA, Edge computing',
    detailedExamples: [
      { title: 'Plataforma Serverless / Sandbox', description: 'Rode milhares de microVMs efêmeras em um único servidor bare-metal.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 1 GB',
    hardwareRec: '16 GB+ / 4+ núcleos / NVMe',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Sistemas, Cloud e Infra de IA',
    subcategories: ['MicroVM', 'Serverless', 'Rust', 'Segurança'],
    repoUrl: 'https://github.com/firecracker-microvm/firecracker',
    downloadUrl: 'https://github.com/firecracker-microvm/firecracker/releases',
    installCommand: 'curl -sSfL https://github.com/firecracker-microvm/firecracker/releases/latest',
    implementationGuide: 'Baixe o binário pré-compilado diretamente no GitHub Releases e combine com kernel vmlinux minimalista.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 70, personalUse: 35, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Iniciar Firecracker', command: './firecracker --api-sock /tmp/firecracker.socket', description: 'Inicia daemon VMM.' }
    ],
    installationSteps: [
      { title: 'Download binário', description: 'Obtenha em github.com/firecracker-microvm/firecracker/releases.' },
      { title: 'Kernel + Rootfs', description: 'Prepare o kernel e sistema de arquivos raiz.' }
    ]
  },
  {
    id: 'qemu',
    position: 40,
    name: 'QEMU',
    focus: 'Emulador e virtualizador genérico open-source capaz de emular dezenas de arquiteturas (ARM, RISC-V, x86, MIPS, PowerPC).',
    advantages: [
      { tag: 'Emulação universal', explanation: 'Execute software ARM/RISC-V/PowerPC diretamente no seu PC x86.' },
      { tag: 'Aceleração KVM/HVF', explanation: 'Alcança performance nativa quando a arquitetura do convidado coincide.' },
      { tag: 'Formatos flexíveis', explanation: 'Criador do padrão QCOW2 com snapshots, thin provisioning e compressão.' }
    ],
    examples: 'Desenvolvimento cross-platform, Pesquisa de kernels, Emulação legada',
    detailedExamples: [
      { title: 'Testes ARM/RISC-V no x86', description: 'Compile e teste imagens embarcadas antes de gravar no hardware.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 5 GB',
    hardwareRec: '8 GB / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores, Pesquisadores e Embarcados',
    subcategories: ['Emulação', 'Cross-platform', 'Open Source', 'Clássico'],
    repoUrl: 'https://gitlab.com/qemu-project/qemu',
    downloadUrl: 'https://www.qemu.org/download/',
    installCommand: 'sudo apt install qemu-system',
    implementationGuide: 'Base de grande parte da virtualização moderna (KVM, Proxmox, UTM, Kata).',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 100, personalUse: 75, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Variável', efficiency: 'Alta (com KVM)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Criar Disco QCOW2', command: 'qemu-img create -f qcow2 mydisk.qcow2 20G', description: 'Cria disco virtual dinâmico.' },
      { title: 'Iniciar VM KVM', command: 'qemu-system-x86_64 -enable-kvm -m 4G -cdrom iso-image.iso', description: 'Inicia VM com aceleração.' }
    ],
    installationSteps: [
      { title: 'Instalar QEMU', description: 'Baixe em qemu.org/download/ ou use seu gerenciador de pacotes.' }
    ]
  },
  {
    id: 'crosvm',
    position: 41,
    name: 'crosvm (Google / ChromeOS)',
    focus: 'VMM moderno escrito em Rust pelo Google para executar apps Android e Linux com sandboxing rigoroso sobre KVM.',
    advantages: [
      { tag: 'Rust & Seccomp', explanation: 'Isola cada dispositivo virtual em processos dedicados com sandboxing estrito.' },
      { tag: 'Pioneiro rust-vmm', explanation: 'Inspirou e compartilha componentes com Firecracker e Cloud Hypervisor.' },
      { tag: 'Virtio moderno', explanation: 'Suporte avançado a GPU paravirtualizada (virtio-gpu / Wayland) e áudio.' }
    ],
    examples: 'ChromeOS, Android Cuttlefish, Sandboxes desktop Linux seguros',
    detailedExamples: [
      { title: 'Sandboxing Desktop', description: 'Execute ambientes Linux gráficos isolados com aceleração GPU.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 5 GB',
    hardwareRec: '8 GB+ / 4+ núcleos / SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros de Sistemas, Segurança e Android/ChromeOS',
    subcategories: ['MicroVM', 'Rust', 'KVM', 'Segurança'],
    repoUrl: 'https://github.com/google/crosvm',
    downloadUrl: 'https://github.com/google/crosvm/releases',
    installCommand: 'git clone https://github.com/google/crosvm',
    implementationGuide: 'Ideal para quem precisa de VMM Rust com forte suporte gráfico/virtio e isolamento por processo.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 90, personalUse: 35, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Executar kernel', command: 'crosvm run --cpus 2 --mem 2048 --disk rootfs.img vmlinux', description: 'Inicia VM mínima.' }
    ],
    installationSteps: [
      { title: 'Compilar ou baixar release', description: 'Acesse github.com/google/crosvm e compile com Cargo.' }
    ]
  },
  {
    id: 'stratovirt',
    position: 42,
    name: 'StratoVirt (Huawei / openEuler)',
    focus: 'Hipervisor leve em Rust do ecossistema openEuler que atende tanto microVMs serverless quanto VMs corporativas padrão.',
    advantages: [
      { tag: 'Escala dupla', explanation: 'Suporta modo microVM ultraleve e modo VM padrão (x86_64 e AArch64).' },
      { tag: 'Memória segura', explanation: 'Escrito em Rust com baixa pegada (< 4 MB de memória base).' },
      { tag: 'Boot instantâneo', explanation: 'Inicialização abaixo de 50ms para cargas serverless.' }
    ],
    examples: 'Serverless enterprise, Nuvens ARM64/openEuler, Isolamento de containers',
    detailedExamples: [
      { title: 'Alternativa Enterprise ao Firecracker', description: 'Combine com iSulad/containerd para sandboxes rápidos.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 2 GB',
    hardwareRec: '8 GB / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros Cloud e Ecossistema openEuler/ARM',
    subcategories: ['MicroVM', 'Rust', 'KVM', 'Serverless'],
    repoUrl: 'https://gitee.com/openeuler/stratovirt',
    downloadUrl: 'https://www.openeuler.org/en/other/projects/stratovirt/',
    installCommand: 'sudo dnf install stratovirt',
    implementationGuide: 'Disponível nativamente nos repositórios do openEuler e para compilação em Linux x86_64/ARM64.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 75, personalUse: 30, edgeComputing: 92 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Versão StratoVirt', command: 'stratovirt --version', description: 'Verifica instalação.' }
    ],
    installationSteps: [
      { title: 'Instalar via openEuler/Cargo', description: 'Consulte openeuler.org/en/other/projects/stratovirt/.' }
    ]
  },
  {
    id: 'libkrun',
    position: 43,
    name: 'libkrun',
    focus: 'Biblioteca embutível de microVM (KVM no Linux, HVF no macOS ARM64) para executar um único processo/container com isolamento de hardware.',
    advantages: [
      { tag: 'Embutível em apps', explanation: 'API C/Rust simples para transformar qualquer processo em microVM.' },
      { tag: 'Linux + macOS (HVF)', explanation: 'Motor usado pelo `podman machine` e `krunvm` com aceleração nativa.' },
      { tag: 'GPU Passthrough leve', explanation: 'Permite acelerar inferência de IA isolada em containers no macOS/Linux.' }
    ],
    examples: 'Containers isolados, Sandboxes locais de IA, macOS virtualization',
    detailedExamples: [
      { title: 'Podman + libkrun', description: 'Execute containers Linux isolados em microVMs no Apple Silicon com GPU.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 2 GB',
    hardwareRec: '8 GB / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Desenvolvedores de Runtimes, Containers e Segurança',
    subcategories: ['MicroVM', 'Rust', 'macOS', 'Containers'],
    repoUrl: 'https://github.com/containers/libkrun',
    downloadUrl: 'https://github.com/containers/libkrun/releases',
    installCommand: 'brew install krunkit',
    implementationGuide: 'Altamente relevante em 2025/2026 para rodar cargas de IA isoladas em containers no macOS.',
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 85, personalUse: 75, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Rodar microVM (krunvm)', command: 'krunvm list', description: 'Lista microVMs criadas com libkrun.' }
    ],
    installationSteps: [
      { title: 'Baixar libkrun/krunvm', description: 'Acesse github.com/containers/libkrun/releases.' }
    ]
  },
  {
    id: 'jailhouse',
    position: 44,
    name: 'Jailhouse (Siemens)',
    focus: 'Hipervisor estático de particionamento Tipo-1 sobre Linux voltado a sistemas embarcados, automação industrial e tempo real (RTOS).',
    advantages: [
      { tag: 'Particionamento determinístico', explanation: 'Divide núcleos de CPU, RAM e PCI sem escalonador complexo.' },
      { tag: 'Tempo real rígido', explanation: 'Execute aplicações bare-metal/RTOS ao lado de Linux no mesmo chip.' },
      { tag: 'Pegada mínima', explanation: 'Ideal para certificações industriais e automotivas.' }
    ],
    examples: 'Automação industrial, Automotivo, Robótica e Sistemas Embarcados',
    detailedExamples: [
      { title: 'Células RTOS + Linux', description: 'Mantenha controle em tempo real isolado da interface Linux principal.' }
    ],
    hardwareMin: '512 MB / 2 núcleos / 4 GB',
    hardwareRec: '4 GB+ / CPU industrial x86/ARM64',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros Embarcados, Automação e Automotivo',
    subcategories: ['Tipo-1', 'Tempo Real', 'Embarcado', 'Open Source'],
    repoUrl: 'https://github.com/siemens/jailhouse',
    downloadUrl: 'https://github.com/siemens/jailhouse/releases',
    implementationGuide: 'Exige kernel Linux preparado e configuração estática de células de hardware.',
    applicabilityMetrics: { enterpriseReady: 80, researchFocus: 90, personalUse: 15, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Determinística', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Listar células', command: 'jailhouse cell list', description: 'Mostra partições ativas no hardware.' }
    ],
    installationSteps: [
      { title: 'Compilar módulo e tools', description: 'Obtenha o código em github.com/siemens/jailhouse.' }
    ]
  },
  {
    id: 'acrn',
    position: 45,
    name: 'ACRN (Linux Foundation / Intel)',
    focus: 'Hipervisor Tipo-1 open-source otimizado para consolidação de cargas IoT, edge industrial e automotivas.',
    advantages: [
      { tag: 'Segurança crítica', explanation: 'Projetado para isolar painéis veiculares, RTOS e Android/Linux.' },
      { tag: 'Baixa latência', explanation: 'Otimizações profundas para processadores Intel Core/Xeon/Atom.' },
      { tag: 'Governança Linux Foundation', explanation: 'Aberto, auditável e focado em cenários embedded.' }
    ],
    examples: 'Cockpits automotivos, Gateways IoT industriais, Edge consolidado',
    detailedExamples: [
      { title: 'Consolidação Industrial', description: 'Substitua 2–3 PCs industriais por um único hardware particionado.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 16 GB',
    hardwareRec: '16 GB+ / CPU Intel IoT/Embedded',
    difficulty: 'Muito Difícil',
    targetAudience: 'Engenheiros IoT, Automotivo e Edge',
    subcategories: ['Tipo-1', 'IoT', 'Edge', 'Linux Foundation'],
    repoUrl: 'https://github.com/projectacrn/acrn-hypervisor',
    downloadUrl: 'https://projectacrn.org/',
    implementationGuide: 'Documentação completa e configurador visual de cenários em projectacrn.org.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 85, personalUse: 15, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Determinística', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Status VMs ACRN', command: 'acrnctl list', description: 'Lista VMs gerenciadas no service VM.' }
    ],
    installationSteps: [
      { title: 'Configurar cenário', description: 'Baixe ferramentas e releases em projectacrn.org.' }
    ]
  },
  {
    id: 'gvisor',
    position: 46,
    name: 'gVisor (Google)',
    focus: 'Kernel de aplicação em Go (runsc) que intercepta syscalls para isolar containers sem a sobrecarga de uma VM tradicional.',
    advantages: [
      { tag: 'Defesa em profundidade', explanation: 'Reduz drasticamente a superfície de ataque exposta ao kernel do host.' },
      { tag: 'Compatível OCI / K8s', explanation: 'Drop-in para Docker e Kubernetes via `RuntimeClass: gvisor`.' },
      { tag: 'Sem nested VT-x', explanation: 'Funciona mesmo dentro de VMs na nuvem sem suporte a virtualização aninhada.' }
    ],
    examples: 'GKE Sandbox, Execução de código não confiável, Multi-tenant SaaS',
    detailedExamples: [
      { title: 'Docker com Isolamento Extra', description: 'Adicione `--runtime=runsc` em containers que executam código externo.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 2 GB',
    hardwareRec: '8 GB+ / 4+ núcleos / SSD',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros de Segurança, Cloud e Kubernetes',
    subcategories: ['Sandbox', 'Containers', 'Segurança', 'Google'],
    repoUrl: 'https://github.com/google/gvisor',
    downloadUrl: 'https://gvisor.dev/docs/user_guide/install/',
    installCommand: 'sudo apt install runsc',
    implementationGuide: 'Excelente alternativa quando KVM/virtualização aninhada não está disponível no servidor.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 70, personalUse: 75, edgeComputing: 80 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Rodar container isolado', command: 'docker run --runtime=runsc --rm alpine uname -a', description: 'Executa sob kernel sandboxed.' }
    ],
    installationSteps: [
      { title: 'Instalar runsc', description: 'Siga o guia oficial em gvisor.dev/docs/user_guide/install/.' }
    ]
  },
  {
    id: 'e2b-sandbox',
    position: 47,
    name: 'E2B Sandbox (AI MicroVMs)',
    focus: 'Infraestrutura open-source de microVMs efêmeras (Firecracker) criada especificamente para agentes de IA executarem código com segurança.',
    advantages: [
      { tag: 'Foco em Agentes IA', explanation: 'SDKs Python/JS prontos para code interpreters, navegadores e terminais.' },
      { tag: 'Boot sub-segundo', explanation: 'Snapshots de memória para subir sandboxes isolados quase instantaneamente.' },
      { tag: 'Open Source / Self-Hosted', explanation: 'Pode ser usado em nuvem ou implantado em infraestrutura própria.' }
    ],
    examples: 'Code Interpreters de LLMs, Agentes autônomos de código, Benchmarks',
    detailedExamples: [
      { title: 'Sandbox Seguro para LLMs', description: 'Deixe seu agente instalar pacotes e rodar scripts sem risco ao host.' }
    ],
    hardwareMin: '8 GB / 4 núcleos / 40 GB (Self-host)',
    hardwareRec: '32 GB+ / 8+ núcleos / NVMe + KVM',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Engenheiros de IA, Plataformas de Agentes e SaaS',
    subcategories: ['MicroVM', 'AI Sandbox', 'Firecracker', 'Open Source'],
    repoUrl: 'https://github.com/e2b-dev/e2b',
    downloadUrl: 'https://github.com/e2b-dev/e2b',
    installCommand: 'npm i e2b',
    implementationGuide: 'Combinação de referência entre Firecracker e orquestração de agentes de IA.',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 85, personalUse: 60, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar SDK JS', command: 'npm install @e2b/code-interpreter', description: 'SDK para controlar sandboxes.' }
    ],
    installationSteps: [
      { title: 'Clonar / Instalar SDK', description: 'Consulte github.com/e2b-dev/e2b para self-host ou cloud.' }
    ]
  },
  {
    id: 'unikraft',
    position: 48,
    name: 'Unikraft',
    focus: 'Framework modular de unikernels (Linux Foundation) que compila aplicações com apenas o necessário do SO em imagens de poucos MB.',
    advantages: [
      { tag: 'Imagens < 10 MB', explanation: 'Superfície de ataque minúscula e uso de RAM até 10x menor que containers.' },
      { tag: 'Boot em milissegundos', explanation: 'Ideal para scale-to-zero extremo em nuvem e borda.' },
      { tag: 'Multi-hypervisor', explanation: 'Gera imagens para KVM, Firecracker, Xen e QEMU.' }
    ],
    examples: 'Serverless ultra-denso, Gateways de rede, Microserviços isolados',
    detailedExamples: [
      { title: 'Unikernel em Firecracker', description: 'Empacote NGINX, Redis ou Python em uma imagem bootável mínima.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 2 GB',
    hardwareRec: '4 GB / 2 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Engenheiros Cloud, Sistemas e Pesquisadores',
    subcategories: ['Unikernel', 'MicroVM', 'Open Source', 'Serverless'],
    repoUrl: 'https://github.com/unikraft/unikraft',
    downloadUrl: 'https://unikraft.org/',
    installCommand: 'curl --proto "=https" --tlsv1.2 -sSf https://get.kraftkit.sh | sh',
    implementationGuide: 'A ferramenta `kraft` CLI simplifica bastante criar e rodar unikernels localmente.',
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 95, personalUse: 40, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Extrema' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Rodar com KraftKit', command: 'kraft run .', description: 'Compila e inicia o unikernel.' }
    ],
    installationSteps: [
      { title: 'Instalar KraftKit', description: 'Execute o script oficial de get.kraftkit.sh.' }
    ]
  },
  {
    id: 'mirageos',
    position: 49,
    name: 'MirageOS',
    focus: 'Sistema operacional biblioteca (unikernel) escrito em OCaml voltado a aplicações de rede altamente seguras e minimalistas.',
    advantages: [
      { tag: 'Segurança de tipos', explanation: 'Escrito em OCaml, evitando classes inteiras de bugs de memória.' },
      { tag: 'Sem shell nem libc pesada', explanation: 'Compila apenas os drivers necessários (TCP/IP, TLS, DNS).' },
      { tag: 'Usado no Qubes OS', explanation: 'Aplicações reais em firewalls e serviços criptográficos.' }
    ],
    examples: 'Firewalls minimalistas, Proxies TLS, Pesquisa em segurança',
    detailedExamples: [
      { title: 'Serviço DNS/TLS Mínimo', description: 'Gere uma imagem única sem sistema de arquivos ou shell atacável.' }
    ],
    hardwareMin: '256 MB / 1 núcleo / 1 GB',
    hardwareRec: '2 GB / 2 núcleos / SSD',
    difficulty: 'Muito Difícil',
    targetAudience: 'Pesquisadores de Segurança e Engenheiros OCaml',
    subcategories: ['Unikernel', 'Segurança', 'OCaml', 'Clássico'],
    repoUrl: 'https://github.com/mirage/mirage',
    downloadUrl: 'https://mirage.io/',
    installCommand: 'opam install mirage',
    implementationGuide: 'Gera targets bootáveis para Solo5, KVM, Xen e Unix.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 98, personalUse: 25, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Extrema' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Configurar unikernel', command: 'mirage configure -t hvt', description: 'Prepara build Solo5/KVM.' }
    ],
    installationSteps: [
      { title: 'Instalar via OPAM', description: 'Siga o guia em mirage.io.' }
    ]
  },
  {
    id: 'nanos-unikernel',
    position: 50,
    name: 'Nanos (NanoVMs)',
    focus: 'Unikernel compatível com POSIX que empacota binários comuns (Go, Node, Python, Java) como microVMs sem reescrever código.',
    advantages: [
      { tag: 'Sem modificar o app', explanation: 'Roda binários Linux padrão com um único processo por VM.' },
      { tag: 'CLI Ops', explanation: 'A ferramenta `ops` gera e sobe imagens localmente ou em AWS/GCP.' },
      { tag: 'Menor superfície', explanation: 'Sem SSH, sem gerenciador de pacotes e sem multi-usuário.' }
    ],
    examples: 'APIs Go/Node em microVM, Cargas financeiras isoladas',
    detailedExamples: [
      { title: 'App Go como Unikernel', description: 'Empacote um binário compilado e execute direto no QEMU/KVM com `ops run`.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 2 GB',
    hardwareRec: '4 GB / 2 núcleos / SSD',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Desenvolvedores Cloud e Segurança',
    subcategories: ['Unikernel', 'MicroVM', 'Open Source', 'Cloud'],
    repoUrl: 'https://github.com/nanovms/nanos',
    downloadUrl: 'https://github.com/nanovms/ops/releases',
    installCommand: 'curl https://ops.city/get.sh -sSfL | sh',
    implementationGuide: 'A maneira mais simples de testar unikernels usando binários existentes.',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 85, personalUse: 50, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Extrema' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Executar binário como VM', command: 'ops run ./meu-binario', description: 'Cria e inicia unikernel Nanos.' }
    ],
    installationSteps: [
      { title: 'Instalar OPS CLI', description: 'Baixe em github.com/nanovms/ops/releases.' }
    ]
  },
  {
    id: 'osv-unikernel',
    position: 51,
    name: 'OSv',
    focus: 'Unikernel open-source clássico projetado especificamente para cargas Java/JVM, C/C++ e Node.js em nuvens KVM/Xen/VMware.',
    advantages: [
      { tag: 'Otimizado para JVM', explanation: 'Excelente desempenho para aplicações Java, Cassandra e bancos em memória.' },
      { tag: 'Zero troca de contexto', explanation: 'Espaço de endereço único reduz overhead de kernel tradicional.' },
      { tag: 'API REST', explanation: 'Inspecione e gerencie a instância remotamente.' }
    ],
    examples: 'Microserviços JVM, Pesquisa em virtualização cloud',
    detailedExamples: [
      { title: 'Instância JVM Enxuta', description: 'Execute apps Java diretamente sobre o hipervisor sem SO Linux completo.' }
    ],
    hardwareMin: '512 MB / 1 núcleo / 2 GB',
    hardwareRec: '4 GB / 2 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores e Engenheiros JVM/Cloud',
    subcategories: ['Unikernel', 'JVM', 'Clássico', 'Open Source'],
    repoUrl: 'https://github.com/cloudius-systems/osv',
    downloadUrl: 'https://github.com/cloudius-systems/osv/releases',
    implementationGuide: 'Um dos projetos pioneiros de unikernel compatível com aplicações reais.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 90, personalUse: 30, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Testar OSv', command: 'scripts/run.py', description: 'Inicia imagem OSv no QEMU.' }
    ],
    installationSteps: [
      { title: 'Baixar release/source', description: 'Acesse github.com/cloudius-systems/osv.' }
    ]
  },
  {
    id: 'wasmer',
    position: 52,
    name: 'Wasmer (Wasm Sandbox Runtime)',
    focus: 'Runtime universal de WebAssembly/WASI que virtualiza aplicações em sandboxes portáteis com inicialização em microssegundos.',
    advantages: [
      { tag: 'Portabilidade total', explanation: 'O mesmo binário Wasm roda em Linux, Windows, macOS e borda.' },
      { tag: 'Cold start < 1ms', explanation: 'Centenas de vezes mais leve e rápido que VMs tradicionais.' },
      { tag: 'WASIX', explanation: 'Extensão POSIX que suporta threads, sockets e apps completos.' }
    ],
    examples: 'Edge functions, Plugins seguros, Serverless de baixa latência',
    detailedExamples: [
      { title: 'Sandbox para Plugins', description: 'Execute extensões de terceiros com permissões estritas de filesystem/rede.' }
    ],
    hardwareMin: '256 MB / 1 núcleo / 100 MB',
    hardwareRec: '2 GB / 2 núcleos',
    difficulty: 'Médio',
    targetAudience: 'Desenvolvedores Full-Stack, Edge e Plataformas',
    subcategories: ['Wasm', 'Sandbox', 'Serverless', 'Moderno'],
    repoUrl: 'https://github.com/wasmerio/wasmer',
    downloadUrl: 'https://github.com/wasmerio/wasmer/releases',
    installCommand: 'curl https://get.wasmer.io -sSfL | sh',
    implementationGuide: 'Complemento cada vez mais usado ao lado de microVMs e containers.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 85, personalUse: 90, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Microssegundos', efficiency: 'Extrema' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Executar pacote Wasm', command: 'wasmer run python/python', description: 'Roda interpretador Python em sandbox Wasm.' }
    ],
    installationSteps: [
      { title: 'Instalar CLI Wasmer', description: 'Execute o instalador de get.wasmer.io.' }
    ]
  },
  {
    id: 'wasmedge',
    position: 53,
    name: 'WasmEdge (CNCF)',
    focus: 'Runtime WebAssembly leve e extensível da CNCF otimizado para cloud-native, edge computing e inferência leve de IA (WASI-NN).',
    advantages: [
      { tag: 'Integração Kubernetes', explanation: 'Executa pods Wasm via containerd/crun lado a lado com Docker.' },
      { tag: 'WASI-NN', explanation: 'Suporte a inferência de modelos de IA dentro de sandboxes Wasm.' },
      { tag: 'CNCF Incubating', explanation: 'Padrão aberto maduro mantido pela comunidade cloud-native.' }
    ],
    examples: 'Microserviços edge, Inferência IA portátil, Funções serverless',
    detailedExamples: [
      { title: 'LLM/IA em Edge Wasm', description: 'Empacote APIs e plugins de inferência em binários de poucos MB.' }
    ],
    hardwareMin: '256 MB / 1 núcleo / 100 MB',
    hardwareRec: '2 GB / 2 núcleos',
    difficulty: 'Médio',
    targetAudience: 'Engenheiros Cloud-Native, IoT e IA Edge',
    subcategories: ['Wasm', 'CNCF', 'Edge', 'Sandbox'],
    repoUrl: 'https://github.com/WasmEdge/WasmEdge',
    downloadUrl: 'https://github.com/WasmEdge/WasmEdge/releases',
    installCommand: 'curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash',
    implementationGuide: 'Combina diretamente com Docker/containerd para cargas de baixíssimo consumo.',
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 85, personalUse: 80, edgeComputing: 100 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Microssegundos', efficiency: 'Extrema' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Verificar versão', command: 'wasmedge --version', description: 'Confirma instalação do runtime.' }
    ],
    installationSteps: [
      { title: 'Instalar WasmEdge', description: 'Use o script oficial ou releases no GitHub.' }
    ]
  },
  {
    id: 'sangfor-hci',
    position: 54,
    name: 'Sangfor HCI',
    focus: 'Plataforma SDDC/HCI completa que integra computação, storage, rede e segurança nativa (microsegmentação/firewall) como substituta ao VMware.',
    advantages: [
      { tag: 'Segurança integrada', explanation: 'Firewall distribuído, microsegmentação e backup nativo no painel.' },
      { tag: 'Forte substituição VMware', explanation: 'Ferramentas dedicadas de migração de vSphere/vSAN.' },
      { tag: 'Operação unificada', explanation: 'Painel único para VMs, storage e topologia de rede.' }
    ],
    examples: 'Empresas médias/grandes, Hospitais, Governo e Filiais',
    detailedExamples: [
      { title: 'Substituição de vSphere + NSX', description: 'Consolide virtualização e segurança de rede em um único stack.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD (por nó)',
    hardwareRec: '128 GB+ / Cluster All-Flash 10GbE+',
    difficulty: 'Médio',
    targetAudience: 'Empresas e Arquitetos SDDC',
    subcategories: ['HCI', 'Enterprise', 'Segurança', 'Pago'],
    repoUrl: 'https://www.sangfor.com/',
    downloadUrl: 'https://www.sangfor.com/cloud-and-infrastructure/products/hci-hyper-converged-infrastructure',
    implementationGuide: 'Comercial (software ou appliance) com avaliação técnica via Sangfor.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 15, personalUse: 10, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal Sangfor HCI', command: 'open https://www.sangfor.com/', description: 'Documentação e trial corporativo.' }
    ],
    installationSteps: [
      { title: 'Solicitar ISO / PoC', description: 'Requisite avaliação pelo portal oficial da Sangfor.' }
    ]
  },
  {
    id: 'smartx-hci',
    position: 55,
    name: 'SmartX (ELF / Enterprise HCI)',
    focus: 'Plataforma HCI enterprise de alto desempenho (hipervisor nativo ELF e storage distribuído SDF) voltada a bancos de dados críticos.',
    advantages: [
      { tag: 'Foco em DBs críticos', explanation: 'Baixa latência e proteção de dados para Oracle, SQL Server e PostgreSQL.' },
      { tag: 'Hipervisor ELF nativo', explanation: 'Alternativa madura baseada em KVM sem dependência de licença VMware.' },
      { tag: 'VMs + Kubernetes', explanation: 'Suporta cargas tradicionais e containers na mesma malha.' }
    ],
    examples: 'Setor financeiro, Indústria, Grandes data centers',
    detailedExamples: [
      { title: 'Cluster Financeiro All-Flash', description: 'Migração de workloads vSAN críticos com SLA enterprise.' }
    ],
    hardwareMin: '64 GB / 16 núcleos / NVMe',
    hardwareRec: '128–256 GB+ / Cluster 3+ nós 25GbE',
    difficulty: 'Médio',
    targetAudience: 'Grandes Empresas e Setor Financeiro',
    subcategories: ['HCI', 'Enterprise', 'KVM', 'Pago'],
    repoUrl: 'https://www.smartx.com/global/',
    downloadUrl: 'https://www.smartx.com/global/',
    implementationGuide: 'Comercial enterprise; oferece edição comunitária limitada/trial sob consulta.',
    applicabilityMetrics: { enterpriseReady: 97, researchFocus: 20, personalUse: 10, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal SmartX', command: 'open https://www.smartx.com/global/', description: 'Acesso à documentação e avaliação.' }
    ],
    installationSteps: [
      { title: 'Solicitar avaliação', description: 'Agende PoC pelo portal global da SmartX.' }
    ]
  },
  {
    id: 'arcfra',
    position: 56,
    name: 'Arcfra (Cloud Operating System)',
    focus: 'Plataforma moderna de nuvem privada projetada para migração gradual do VMware (reaproveitando SAN/NAS ou escalando para HCI).',
    advantages: [
      { tag: 'Migração V2V embutida', explanation: 'Ferramentas integradas de conversão VMware com mínimo downtime.' },
      { tag: 'Modular', explanation: 'Comece apenas pelo hipervisor e ative HCI, SDN e K8s quando precisar.' },
      { tag: 'Unified UI', explanation: 'Gerenciamento simples de VMs e clusters Kubernetes.' }
    ],
    examples: 'Migração progressiva de VMware, Nuvens privadas corporativas',
    detailedExamples: [
      { title: 'Reaproveitamento de SAN', description: 'Substitua apenas o ESXi mantendo seu storage existente no dia 1.' }
    ],
    hardwareMin: '32 GB / 8 núcleos / SSD',
    hardwareRec: '128 GB+ / Cluster NVMe',
    difficulty: 'Médio',
    targetAudience: 'Empresas Mid-Market e Enterprise',
    subcategories: ['HCI', 'Cloud', 'Enterprise', 'Pago'],
    repoUrl: 'https://www.arcfra.com/',
    downloadUrl: 'https://www.arcfra.com/',
    implementationGuide: 'Comercial com demonstração e trial oficial através de arcfra.com.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 20, personalUse: 15, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal Arcfra', command: 'open https://www.arcfra.com/', description: 'Página oficial e guias de migração.' }
    ],
    installationSteps: [
      { title: 'Solicitar trial', description: 'Acesse arcfra.com para pacote de avaliação.' }
    ]
  },
  {
    id: 'platform9',
    position: 57,
    name: 'Platform9 (Private Cloud Director)',
    focus: 'Plataforma de nuvem privada baseada em KVM e Kubernetes com gerenciamento SaaS automatizado (upgrades, patches e SLA remoto).',
    advantages: [
      { tag: 'Operação SaaS', explanation: 'Plano de controle gerenciado em nuvem reduz esforço local de SRE.' },
      { tag: 'Alternativa OpenStack/VMware', explanation: 'Entrega autoatendimento e multi-tenancy sem complexidade bruta.' },
      { tag: 'KVM + K8s', explanation: 'Convivência nativa de VMs tradicionais e containers.' }
    ],
    examples: 'Nuvens privadas enterprise, Telecom, Filiais gerenciadas remotamente',
    detailedExamples: [
      { title: 'Private Cloud Zero-Touch', description: 'Converta servidores bare-metal em nuvem privada gerenciada remotamente.' }
    ],
    hardwareMin: '16 GB / 4 núcleos / SSD',
    hardwareRec: '64 GB+ / Cluster multi-nó',
    difficulty: 'Médio',
    targetAudience: 'Empresas e Equipes Cloud/Platform',
    subcategories: ['Cloud', 'KVM', 'Kubernetes', 'SaaS-Managed'],
    repoUrl: 'https://platform9.com/',
    downloadUrl: 'https://platform9.com/',
    implementationGuide: 'Produto comercial com arquitetura SaaS control plane e agentes leves nos hosts Linux.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 30, personalUse: 15, edgeComputing: 85 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Portal Platform9', command: 'open https://platform9.com/', description: 'Documentação e acesso ao produto.' }
    ],
    installationSteps: [
      { title: 'Cadastrar organização', description: 'Solicite acesso em platform9.com e conecte os nós KVM.' }
    ]
  },
  {
    id: 'starwind-vsan',
    position: 58,
    name: 'StarWind Virtual SAN / HCA',
    focus: 'Storage virtualizado de alta disponibilidade e appliances HCI leves compatíveis com Hyper-V, Proxmox VE e VMware.',
    advantages: [
      { tag: 'Cluster de 2 nós', explanation: 'Alta disponibilidade real sem exigir 3º nó físico de witness.' },
      { tag: 'Multi-hypervisor', explanation: 'Funciona com Hyper-V, ESXi, Proxmox VE e KVM.' },
      { tag: 'Edição Grátis', explanation: 'Versão VSAN Free disponível para homelabs e SMBs.' }
    ],
    examples: 'Clusters ROBO/Edge de 2 nós, Homelabs HA, Substituição de vSAN',
    detailedExamples: [
      { title: 'HA em Apenas 2 Servidores', description: 'Crie armazenamento NVMe espelhado entre 2 hosts Hyper-V ou Proxmox.' }
    ],
    hardwareMin: '8 GB / 2 núcleos / SSDs dedicados',
    hardwareRec: '32 GB+ / 10GbE+ NVMe',
    difficulty: 'Médio',
    targetAudience: 'SMBs, Edge/ROBO e Homelabbers',
    subcategories: ['HCI', 'Storage', 'Hyper-V', 'Proxmox'],
    repoUrl: 'https://www.starwindsoftware.com/',
    downloadUrl: 'https://www.starwindsoftware.com/starwind-virtual-san',
    implementationGuide: 'Disponível como appliance CVM ou instalador Windows com edição gratuita para uso via PowerShell/CLI.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 25, personalUse: 85, edgeComputing: 95 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal de Download', command: 'open https://www.starwindsoftware.com/starwind-virtual-san', description: 'Acesso à edição comercial e Free.' }
    ],
    installationSteps: [
      { title: 'Baixar CVM/Instalador', description: 'Obtenha em starwindsoftware.com/starwind-virtual-san.' }
    ]
  },
  {
    id: 'oracle-olvm',
    position: 59,
    name: 'Oracle Linux Virtualization Manager (OLVM)',
    focus: 'Plataforma enterprise da Oracle baseada em oVirt para gerenciar clusters KVM otimizados sobre Oracle Linux (UEK).',
    advantages: [
      { tag: 'Foco Oracle DB', explanation: 'Particionamento de licença reconhecido para bancos Oracle.' },
      { tag: 'Base oVirt aberta', explanation: 'Console web robusto com live migration, snapshots e HA.' },
      { tag: 'Custo previsível', explanation: 'Incluso no suporte Oracle Linux sem taxas extra por socket.' }
    ],
    examples: 'Empresas usuárias de Oracle Database, Migração ESXi → Oracle Linux',
    detailedExamples: [
      { title: 'Cluster KVM para Oracle', description: 'Economize significativamente em licenciamento de banco com hard partitioning.' }
    ],
    hardwareMin: '16 GB / 4 núcleos / 60 GB',
    hardwareRec: '64 GB+ / 8+ núcleos / SAN ou NFS',
    difficulty: 'Difícil',
    targetAudience: 'Admins Oracle e Empresas Enterprise',
    subcategories: ['Enterprise', 'KVM', 'oVirt', 'Oracle'],
    repoUrl: 'https://docs.oracle.com/en/virtualization/oracle-linux-virtualization-manager/',
    downloadUrl: 'https://www.oracle.com/virtualization/oracle-linux-virtualization-manager/',
    implementationGuide: 'Pacotes gratuitos via Oracle Linux Yum Server; suporte pago opcional.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 20, personalUse: 25, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar Engine (OL)', command: 'sudo dnf install oracle-ovirt-release-45-el8 && sudo dnf install ovirt-engine', description: 'Instala gerenciador OLVM.' }
    ],
    installationSteps: [
      { title: 'Configurar Oracle Linux', description: 'Habilite repositórios OLVM conforme docs.oracle.com.' }
    ]
  },
  {
    id: 'cockpit-machines',
    position: 60,
    name: 'Cockpit Machines (Linux Web UI)',
    focus: 'Plugin web oficial ultraleve do Cockpit (Red Hat) para criar, monitorar e gerenciar VMs KVM/libvirt direto no navegador.',
    advantages: [
      { tag: 'Quase zero overhead', explanation: 'Roda sob demanda via systemd sem daemon pesado consumindo RAM.' },
      { tag: 'Nativo Linux', explanation: 'Integrado a RHEL, Fedora, AlmaLinux, Rocky, Ubuntu e Debian.' },
      { tag: 'Simplicidade total', explanation: 'Ideal para hosts individuais sem precisar instalar Proxmox inteiro.' }
    ],
    examples: 'Servidores Linux single-node, Homelabs minimalistas, Edge nodes',
    detailedExamples: [
      { title: 'UI Web para KVM Puro', description: 'Administre VMs, discos, redes e terminal VNC em https://IP:9090.' }
    ],
    hardwareMin: '2 GB / 1 núcleo / 15 GB',
    hardwareRec: '8 GB+ / 4+ núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Admins Linux, Devs e Homelabbers',
    subcategories: ['Web UI', 'KVM', 'Open Source', 'Leve'],
    repoUrl: 'https://github.com/cockpit-project/cockpit-machines',
    downloadUrl: 'https://cockpit-project.org/',
    installCommand: 'sudo apt install cockpit cockpit-machines && sudo systemctl enable --now cockpit.socket',
    implementationGuide: 'Melhor escolha para gerenciar VMs KVM de forma visual em uma distro Linux já existente.',
    applicabilityMetrics: { enterpriseReady: 82, researchFocus: 55, personalUse: 98, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Nativa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Ativar painel web', command: 'sudo systemctl enable --now cockpit.socket', description: 'Disponibiliza interface na porta 9090.' }
    ],
    installationSteps: [
      { title: 'Instalar pacotes', description: 'Use `apt install cockpit cockpit-machines` (ou `dnf`) e acesse :9090.' }
    ]
  },
  {
    id: 'omnios',
    position: 61,
    name: 'OmniOS (illumos / bhyve + Zones)',
    focus: 'SO servidor derivado do kernel illumos (OpenSolaris) combinando ZFS, Crossbow, DTrace, Zones nativas e VMs bhyve.',
    advantages: [
      { tag: 'Estabilidade servidor', explanation: 'Ciclo LTS previsível com atualizações seguras (Boot Environments ZFS).' },
      { tag: 'Zones + bhyve', explanation: 'Execute containers nativos de SO e VMs Linux/Windows no mesmo host.' },
      { tag: 'DTrace & ZFS', explanation: 'Ferramentas maduras de diagnóstico e armazenamento corporativo.' }
    ],
    examples: 'Servidores ZFS/NAS, Hipervisores illumos, Infraestrutura Unix clássica',
    detailedExamples: [
      { title: 'Storage + Compute Unix', description: 'Rode pools ZFS críticos junto a Zones e VMs gerenciadas via `zad`.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 16 GB',
    hardwareRec: '32 GB+ / 4+ núcleos / ZFS SSD',
    difficulty: 'Difícil',
    targetAudience: 'Admins Unix/illumos e Entusiastas ZFS',
    subcategories: ['illumos', 'ZFS', 'Zones', 'bhyve'],
    repoUrl: 'https://github.com/omniosorg',
    downloadUrl: 'https://omnios.org/download.html',
    implementationGuide: 'Alternativa de instalação tradicional em disco ao SmartOS (que é live-boot).',
    applicabilityMetrics: { enterpriseReady: 84, researchFocus: 80, personalUse: 55, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar Zones/VMs', command: 'zoneadm list -cv', description: 'Exibe Zones e VMs bhyve ativas.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO LTS', description: 'Acesse omnios.org/download.html.' }
    ]
  },
  {
    id: 'openbsd-vmm',
    position: 62,
    name: 'OpenBSD vmm / vmd',
    focus: 'Hipervisor minimalista e auditado por segurança integrado diretamente ao sistema base do OpenBSD.',
    advantages: [
      { tag: 'Segurança radical', explanation: 'Desenvolvido sob a filosofia OpenBSD com privilege separation e pledge/unveil.' },
      { tag: 'Zero dependências externas', explanation: 'Já vem no kernel base e é configurado via `/etc/vm.conf`.' },
      { tag: 'Código enxuto', explanation: 'Muito fácil de auditar comparado a pilhas QEMU gigantes.' }
    ],
    examples: 'Roteadores/firewalls virtualizados, Servidores Unix seguros, Labs BSD',
    detailedExamples: [
      { title: 'VMs Headless Seguras', description: 'Gerencie instâncias OpenBSD e Linux diretamente com `vmctl`.' }
    ],
    hardwareMin: '1 GB / 1 núcleo / 8 GB',
    hardwareRec: '8 GB / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Admins BSD e Especialistas em Segurança',
    subcategories: ['BSD', 'Segurança', 'Hypervisor', 'Minimalista'],
    repoUrl: 'https://www.openbsd.org/',
    downloadUrl: 'https://www.openbsd.org/faq/faq14.html',
    installCommand: 'fw_update vmm-firmware && rcctl enable vmd && rcctl start vmd',
    implementationGuide: 'Focado em simplicidade e VMs headless (sem foco em aceleração gráfica desktop).',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 85, personalUse: 65, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Listar VMs', command: 'vmctl status', description: 'Mostra status das VMs no vmd.' }
    ],
    installationSteps: [
      { title: 'Instalar OpenBSD', description: 'Baixe uma ISO oficial OpenBSD e habilite o daemon `vmd`.' }
    ]
  },
  {
    id: 'netbsd-nvmm',
    position: 63,
    name: 'NetBSD NVMM',
    focus: 'Backend nativo de virtualização acelerada por hardware do NetBSD integrado diretamente ao QEMU.',
    advantages: [
      { tag: 'Design limpo', explanation: 'Separado entre driver de kernel mínimo e libnvmm em userland.' },
      { tag: 'Integração QEMU', explanation: 'Rode Windows, Linux e BSD com aceleração (`-accel nvmm`).' },
      { tag: 'Portabilidade BSD', explanation: 'Forte exemplo de engenharia minimalista em virtualização.' }
    ],
    examples: 'Servidores NetBSD, Pesquisa acadêmica em hipervisores',
    detailedExamples: [
      { title: 'QEMU + NVMM', description: 'Inicie VMs x86_64 aceleradas diretamente em hosts NetBSD.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 10 GB',
    hardwareRec: '8 GB+ / 4 núcleos / SSD',
    difficulty: 'Difícil',
    targetAudience: 'Pesquisadores, Engenheiros de SO e Usuários BSD',
    subcategories: ['BSD', 'Kernel', 'QEMU', 'Minimalista'],
    repoUrl: 'https://www.netbsd.org/',
    downloadUrl: 'https://www.netbsd.org/',
    installCommand: 'modload nvmm && qemu-system-x86_64 -accel nvmm',
    implementationGuide: 'Disponível nativamente no NetBSD amd64 (também portado para DragonFly BSD).',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 95, personalUse: 45, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Carregar módulo', command: 'modload nvmm', description: 'Ativa acelerador NVMM no kernel.' }
    ],
    installationSteps: [
      { title: 'Instalar NetBSD', description: 'Obtenha releases oficiais em netbsd.org.' }
    ]
  },
  {
    id: 'ibm-powervm',
    position: 64,
    name: 'IBM PowerVM (VIOS / LPAR)',
    focus: 'Hipervisor histórico de missão crítica para servidores IBM Power Systems (AIX, IBM i e Linux Power).',
    advantages: [
      { tag: 'Confiabilidade extrema', explanation: 'Particionamento lógico (LPAR) com disponibilidade de mainframe.' },
      { tag: 'Live Partition Mobility', explanation: 'Mova partições críticas entre servidores sem parada.' },
      { tag: 'Micro-partitioning', explanation: 'Compartilhamento granular de CPUs Power.' }
    ],
    examples: 'Bancos, Seguradoras, ERPs críticos AIX / IBM i',
    detailedExamples: [
      { title: 'Consolidado AIX + Linux', description: 'Execute bancos corporativos de altíssimo throughput em um único chassi Power.' }
    ],
    hardwareMin: 'Hardware dedicado IBM Power',
    hardwareRec: 'IBM Power10/Power11 + HMC + VIOS',
    difficulty: 'Muito Difícil',
    targetAudience: 'Grandes Empresas, Bancos e Admins AIX/IBM i',
    subcategories: ['Enterprise', 'IBM Power', 'Clássico', 'Pago'],
    repoUrl: 'https://www.ibm.com/products/powervm',
    downloadUrl: 'https://www.ibm.com/servers/eserv/ess/',
    implementationGuide: 'Acesso restrito a clientes com contrato IBM através do portal Entitled Systems Support (ESS).',
    applicabilityMetrics: { enterpriseReady: 100, researchFocus: 10, personalUse: 5, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Portal IBM ESS', command: 'open https://www.ibm.com/servers/eserv/ess/', description: 'Mídia VIOS e updates oficiais.' }
    ],
    installationSteps: [
      { title: 'Baixar via ESS', description: 'Autentique com IBM ID vinculado ao número de cliente.' }
    ]
  },
  {
    id: 'solaris-zones',
    position: 65,
    name: 'Oracle Solaris Zones',
    focus: 'Pioneira tecnologia histórica de virtualização em nível de SO (containers) integrada ao Oracle Solaris com ZFS e DTrace.',
    advantages: [
      { tag: 'Origem dos containers', explanation: 'Inspiração direta para conceitos modernos de isolamento de SO.' },
      { tag: 'Branded Zones', explanation: 'Permite executar ambientes legados Solaris 10 dentro do Solaris 11.' },
      { tag: 'Kernel Zones', explanation: 'Isolamento total de kernel mantendo a leveza administrativa.' }
    ],
    examples: 'Sistemas corporativos legados Solaris, Bancos e Telecom',
    detailedExamples: [
      { title: 'Modernização de Solaris 10', description: 'Consolide servidores antigos dentro de Branded Zones em hardware novo.' }
    ],
    hardwareMin: '4 GB / 2 núcleos / 20 GB',
    hardwareRec: '32 GB+ / SPARC ou x86_64',
    difficulty: 'Difícil',
    targetAudience: 'Admins Solaris e Infraestrutura Legada',
    subcategories: ['Unix', 'Containers', 'Clássico', 'Oracle'],
    repoUrl: 'https://www.oracle.com/solaris/',
    downloadUrl: 'https://www.oracle.com/solaris/technologies/downloads.html',
    implementationGuide: 'Integrado diretamente ao Oracle Solaris; ISOs e templates disponíveis no portal da Oracle.',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 40, personalUse: 20, edgeComputing: 10 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Mínima', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Listar Zones', command: 'zoneadm list -cv', description: 'Mostra status de todas as zonas Solaris.' }
    ],
    installationSteps: [
      { title: 'Baixar mídia Solaris', description: 'Acesse oracle.com/solaris/technologies/downloads.html.' }
    ]
  },
  {
    id: 'proxmox-backup-server',
    position: 66,
    name: 'Proxmox Backup Server (PBS)',
    focus: 'Plataforma dedicada da Proxmox para backup incremental, deduplicação em bloco, compressão Zstd e criptografia de VMs/LXC.',
    advantages: [
      { tag: 'Deduplicação global', explanation: 'Economiza terabytes armazenando blocos únicos entre múltiplas VMs e backups.' },
      { tag: 'Criptografia cliente', explanation: 'Dados criptografados na origem antes de chegarem ao servidor PBS.' },
      { tag: 'Integração PVE', explanation: 'Restauração granular e verificação periódica nativa no Proxmox VE.' }
    ],
    examples: 'Servidor de backup Proxmox VE, Replicação off-site entre filiais, Estratégia 3-2-1',
    detailedExamples: [
      { title: 'Backup Imutável 3-2-1', description: 'Replique backups entre um PBS local e um segundo PBS remoto criptografado.' }
    ],
    hardwareMin: '2 GB / 2 núcleos / 32 GB',
    hardwareRec: '8–16 GB / 4+ núcleos / SSD NVMe + HDDs ZFS',
    difficulty: 'Fácil',
    targetAudience: 'Usuários Proxmox, SMBs e Homelabbers',
    subcategories: ['Proxmox', 'Storage', 'Enterprise', 'Open Source'],
    repoUrl: 'https://git.proxmox.com/',
    downloadUrl: 'https://www.proxmox.com/en/downloads/proxmox-backup-server',
    implementationGuide: 'Gratuito com todos os recursos desbloqueados; roda em hardware dedicado ou VM separada.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 25, personalUse: 98, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar datastores', command: 'proxmox-backup-manager datastore list', description: 'Mostra datastores configurados no PBS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO PBS', description: 'Acesse proxmox.com/en/downloads/proxmox-backup-server.' },
      { title: 'Acessar painel :8007', description: 'Crie seu datastore e vincule no Proxmox VE.' }
    ]
  }
];

export const VIRTUALIZATION_PLATFORMS: Platform[] = attachVirtualizationMedia(RAW_VIRTUALIZATION_PLATFORMS);
