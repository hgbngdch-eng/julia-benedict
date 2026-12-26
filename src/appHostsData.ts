import { Platform, VideoLink } from './types';
import { attachDistroMedia } from './distroMedia';

export type AppHostCategory = 'homeserver' | 'nas' | 'apphost' | 'specialized';

export interface AppHostMeta {
  category: AppHostCategory;
  hostEngine: string;
  storageArchitecture: string;
  appCatalog: string;
  accessAndSecurity: string;
  backupAndRestore: string;
}

function ytSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function makeHostVideos(name: string, queryBase: string, officialChannel?: string, officialLabel?: string): VideoLink[] {
  const videos: VideoLink[] = [
    {
      title: `Instalação e primeiros passos: ${name} (2026)`,
      url: ytSearch(`${queryBase} install setup tutorial 2026`),
      kind: 'tutorial',
      channel: 'YouTube · Guias 2026',
      year: '2026',
    },
    {
      title: `Apps, storage e gerenciamento no ${name}`,
      url: ytSearch(`${queryBase} apps review demo homelab`),
      kind: 'deep-dive',
      channel: 'YouTube · Deep Dive',
      year: '2025/2026',
    },
  ];
  if (officialChannel) {
    videos.push({
      title: officialLabel || `Canal oficial — ${name}`,
      url: officialChannel,
      kind: 'official',
      channel: 'Canal Oficial',
      year: 'Atualizado',
    });
  } else {
    videos.push({
      title: `Comparativos: ${name} vs alternativas self-hosted (2026)`,
      url: ytSearch(`${queryBase} vs alternative self hosted 2026`),
      kind: 'comparison',
      channel: 'YouTube · Comparativos',
      year: '2026',
    });
  }
  return videos;
}

const RAW_APP_HOSTS_PLATFORMS: Platform[] = [
  {
    id: 'zimaos-host',
    position: 1,
    name: 'ZimaOS',
    focus: 'Sistema host integrado moderno para nuvem pessoal, NAS doméstico e apps Docker (evolução dedicada do CasaOS).',
    advantages: [
      { tag: 'Interface intuitiva', explanation: 'Gestão visual simples de arquivos, RAID e containers Docker sem necessidade de terminal.' },
      { tag: 'Foco plug-and-play', explanation: 'Otimizado para mini-PCs, PCs reciclados e hardware ZimaBlade/ZimaCube.' },
      { tag: 'App Store integrada', explanation: 'Deploy rápido de Jellyfin, Immich, Nextcloud e serviços locais em um clique.' }
    ],
    examples: 'Nuvem pessoal doméstica, Mini-servidor multimídia, NAS simples com apps',
    detailedExamples: [
      { title: 'Nuvem Privada Familiar', description: 'Centralize fotos, mídia e compartilhamentos SMB em uma única interface web limpa.' },
      { title: 'Mini-Servidor Docker Local', description: 'Rode stacks de automação e servidores de mídia em hardware compacto de baixo consumo.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 16 GB SSD',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD + HDDs',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Usuários Domésticos',
    subcategories: ['HomeServer', 'NAS', 'Containers'],
    repoUrl: 'https://github.com/IceWhaleTech/ZimaOS',
    downloadUrl: 'https://www.zimaspace.com/zimaos',
    implementationGuide: 'Disponível como imagem ISO/IMG oficial no portal ZimaSpace e GitHub Releases.',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 20, personalUse: 100, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar containers', command: 'docker ps', description: 'Exibe aplicativos Docker ativos no ZimaOS.' },
      { title: 'Status dos discos', command: 'lsblk -o NAME,FSTYPE,SIZE,MOUNTPOINT', description: 'Lista unidades e partições conectadas.' },
      { title: 'Logs do sistema', command: 'journalctl -u zimaos -f', description: 'Monitora logs do serviço principal do ZimaOS.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem ZimaOS', description: 'Acesse zimaspace.com/zimaos ou github.com/IceWhaleTech/ZimaOS.' },
      { title: 'Gravar em pendrive/SSD', description: 'Use balenaEtcher ou Rufus para gravar a imagem no disco de destino.' },
      { title: 'Assistente web inicial', description: 'Dê boot e acesse http://zimaos.local para configurar armazenamento e apps.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ZMA',
    accentHex: '#06b6d4',
    imageCaption: 'Host integrado moderno para nuvem pessoal, RAID e Docker com interface amigável.',
    videos: makeHostVideos('ZimaOS', 'ZimaOS personal cloud NAS Docker'),
  },
  {
    id: 'umbrelos',
    position: 2,
    name: 'umbrelOS',
    focus: 'Sistema operacional integrado de home server focado em privacidade e self-hosting com loja de aplicativos de um clique.',
    advantages: [
      { tag: 'Experiência polished', explanation: 'Desktop web elegante e amigável voltado a qualquer nível de usuário sem atritos.' },
      { tag: 'Umbrel App Store', explanation: 'Centenas de apps prontos (Immich, Jellyfin, Tailscale, nós Bitcoin e Pi-hole).' },
      { tag: 'x86 e Raspberry Pi', explanation: 'Imagens oficiais dedicadas para Raspberry Pi 5 e mini-PCs x86_64.' }
    ],
    examples: 'Home server pessoal, Mídia/fotos privadas, Nós Bitcoin/Lightning, Automação residencial',
    detailedExamples: [
      { title: 'Self-Hosting Descomplicado', description: 'Suba uma suíte inteira de privacidade em minutos sem editar arquivos YAML.' },
      { title: 'Nó Soberano Pessoal', description: 'Execute Bitcoin Core, Electrum e Lightning Network com gestão visual simplificada.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 32 GB Disco',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD NVMe 500 GB+',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Entusiastas de Privacidade',
    subcategories: ['HomeServer', 'Containers', 'Moderno'],
    repoUrl: 'https://github.com/getumbrel/umbrel',
    downloadUrl: 'https://umbrel.com/',
    implementationGuide: 'Instale via ISO x86_64, imagem Raspberry Pi ou script oficial em Debian/Ubuntu.',
    applicabilityMetrics: { enterpriseReady: 25, researchFocus: 20, personalUse: 100, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar em Linux', command: 'curl -L https://umbrel.sh | bash', description: 'Script oficial para ambiente Linux compatível.' },
      { title: 'Status dos serviços', command: 'sudo ~/umbrel/scripts/app status', description: 'Consulta status das aplicações instaladas.' },
      { title: 'Reiniciar Umbrel', command: 'sudo ~/umbrel/scripts/stop && sudo ~/umbrel/scripts/start', description: 'Reinicia o stack do umbrelOS.' }
    ],
    installationSteps: [
      { title: 'Baixar umbrelOS', description: 'Acesse umbrel.com/ e escolha a versão para x86 ou Raspberry Pi.' },
      { title: 'Gravar mídia de boot', description: 'Grave a imagem no drive de armazenamento usando balenaEtcher.' },
      { title: 'Acessar umbrel.local', description: 'Conecte à rede local e acesse http://umbrel.local para criar sua conta.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'UMB',
    accentHex: '#8b5cf6',
    imageCaption: 'Appliance elegante de self-hosting com loja de aplicativos de um clique.',
    videos: makeHostVideos('umbrelOS', 'umbrelOS home server app store'),
  },
  {
    id: 'casaos-host',
    position: 3,
    name: 'CasaOS',
    focus: 'Sistema de nuvem pessoal open-source leve da IceWhale projetado para rodar sobre qualquer distribuição Linux.',
    advantages: [
      { tag: 'Instalação em 1 comando', explanation: 'Roda como camada sobre Debian, Ubuntu, Raspberry Pi OS ou Alpine.' },
      { tag: 'Loja de aplicativos simples', explanation: 'Instale serviços populares com um clique e adicione repositórios comunitários.' },
      { tag: 'Gestão visual de drives', explanation: 'Compartilhamento SMB fácil e pooling de discos via MergerFS.' }
    ],
    examples: 'Transformação de PCs velhos em servidores, Raspberry Pi home server, Dashboard Docker',
    detailedExamples: [
      { title: 'Servidor Leve em PC Reciclado', description: 'Dê vida nova a hardware antigo com painel amigável e consumo mínimo de memória.' },
      { title: 'Hub de Mídia Doméstico', description: 'Compartilhe pastas pela rede e suba Plex/Jellyfin e Transmission em poucos minutos.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 16 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Usuários de SBC',
    subcategories: ['HomeServer', 'Containers', 'Leve'],
    repoUrl: 'https://github.com/IceWhaleTech/CasaOS',
    downloadUrl: 'https://casaos.io/',
    installCommand: 'curl -fsSL https://get.casaos.io | sudo bash',
    implementationGuide: 'Instale sobre qualquer distribuição Linux Debian/Ubuntu existente com apenas um comando curl.',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 15, personalUse: 100, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalação rápida', command: 'curl -fsSL https://get.casaos.io | sudo bash', description: 'Instala o CasaOS no Linux.' },
      { title: 'Verificar status', command: 'systemctl status casaos', description: 'Verifica se os serviços CasaOS estão em execução.' },
      { title: 'Atualizar CasaOS', command: 'casaos-cli update', description: 'Aplica atualizações disponíveis do painel.' }
    ],
    installationSteps: [
      { title: 'Preparar SO base', description: 'Instale Ubuntu Server, Debian ou Raspberry Pi OS no hardware.' },
      { title: 'Executar instalador', description: 'Cole o comando curl oficial no terminal via SSH.' },
      { title: 'Abrir dashboard', description: 'Acesse o IP do servidor na porta 80 pelo navegador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CSO',
    accentHex: '#0ea5e9',
    imageCaption: 'Sistema de nuvem pessoal leve e amigável da IceWhale para containers Docker.',
    videos: makeHostVideos('CasaOS', 'CasaOS install tutorial homelab docker'),
  },
  {
    id: 'unraid-os',
    position: 4,
    name: 'Unraid OS',
    focus: 'Sistema operacional de armazenamento com paridade, gerenciador de containers Docker com Community Applications e hipervisor KVM.',
    advantages: [
      { tag: 'Array com paridade flexível', explanation: 'Permite misturar discos de tamanhos diferentes mantendo 1 ou 2 discos de paridade protegidos.' },
      { tag: 'Community Applications (CA)', explanation: 'Milhares de templates Docker mantidos pela comunidade com instalação e configuração gráfica.' },
      { tag: 'KVM com passthrough total', explanation: 'Isolamento de GPUs, portas USB e NVMe para VMs Windows de jogos ou servidores de trabalho.' }
    ],
    examples: 'NAS doméstico avançado, Homelab de mídia massiva, Servidor de virtualização e containers',
    detailedExamples: [
      { title: 'Media Server de Alta Capacidade', description: 'Expanda o armazenamento disco a disco sem reformatar o array, usando paridade dedicada.' },
      { title: 'Estação Híbrida NAS + Gaming VM', description: 'Compartilhe arquivos em rede enquanto passa GPU dedicada para uma VM de jogos local.' }
    ],
    hardwareMin: '4 GB RAM / Processador x86_64 / Pen Drive USB de boot',
    hardwareRec: '16–64 GB RAM / Processador multi-core / SSD Cache NVMe + HDDs',
    difficulty: 'Fácil',
    targetAudience: 'Homelabbers, Entusiastas e Criadores de Mídia',
    subcategories: ['NAS', 'Containers', 'Hipervisor Base'],
    repoUrl: 'https://unraid.net/',
    downloadUrl: 'https://unraid.net/download',
    implementationGuide: 'Instalação via Unraid USB Creator oficial em um pen drive USB de qualidade com GUID exclusivo.',
    applicabilityMetrics: { enterpriseReady: 68, researchFocus: 35, personalUse: 100, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'Passthrough KVM', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status do array', command: 'mdcmd status', description: 'Exibe status do array de discos e paridade do Unraid.' },
      { title: 'Listar containers ativos', command: 'docker ps', description: 'Lista containers gerenciados pela aba Docker.' },
      { title: 'Verificar logs do sistema', command: 'tail -f /var/log/syslog', description: 'Acompanha mensagens de hardware e sistema.' }
    ],
    installationSteps: [
      { title: 'Baixar Unraid USB Creator', description: 'Acesse unraid.net/download e grave o instalador no pen drive.' },
      { title: 'Boot via USB', description: 'Configure a BIOS para inicializar pelo pendrive em modo UEFI/Legacy.' },
      { title: 'Configurar Array e CA', description: 'Acesse o IP do Unraid, atribua discos de paridade/dados e instale o Community Applications.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'UNR',
    accentHex: '#f97316',
    imageCaption: 'Sistema NAS flexível com proteção por paridade, Community Apps e KVM.',
    videos: makeHostVideos('Unraid OS', 'Unraid setup tutorial homelab docker'),
  },
  {
    id: 'truenas-scale-os',
    position: 5,
    name: 'TrueNAS SCALE (OpenZFS)',
    focus: 'Appliance NAS corporativo integrado baseado em Debian + OpenZFS com compartilhamentos SMB/NFS/iSCSI, apps Docker e VMs.',
    advantages: [
      { tag: 'OpenZFS completo', explanation: 'Integridade de dados ponta a ponta, scrubs, RAIDZ e replicação nativa de snapshots.' },
      { tag: 'Apps & VMs', explanation: 'Execute containers Docker/Incus e VMs KVM no mesmo appliance com isolamento robusto.' },
      { tag: 'Edição Community', explanation: 'Gratuito e robusto tanto para homelabs avançados quanto pequenas e médias empresas.' }
    ],
    examples: 'NAS corporativo, Storage central de backups, Servidor de mídia + apps',
    detailedExamples: [
      { title: 'Storage Central ZFS', description: 'Sirva datastores NFS/iSCSI para clusters Proxmox e backups imutáveis com ZFS snapshots.' },
      { title: 'Servidor de Arquivos SMB Seguro', description: 'Controle de acesso granular ACL com integração Active Directory e replicação externa.' }
    ],
    hardwareMin: '8 GB RAM / 2 núcleos / 16 GB Boot SSD',
    hardwareRec: '32 GB+ ECC RAM / 4+ núcleos / HDDs/NVMe ZFS',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers, SMBs e Admins de Storage',
    subcategories: ['NAS', 'ZFS', 'Enterprise'],
    repoUrl: 'https://github.com/truenas',
    downloadUrl: 'https://www.truenas.com/download-truenas-community-edition/',
    implementationGuide: 'Recomenda-se disco dedicado para o SO e discos separados para pools OpenZFS.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 40, personalUse: 98, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status dos pools', command: 'zpool status', description: 'Verifica saúde e scrubs dos pools OpenZFS.' },
      { title: 'Listar datasets', command: 'zfs list', description: 'Exibe datasets, compressão e espaço utilizado.' },
      { title: 'Listar apps ativos', command: 'cli -c "app chart_release query name,status"', description: 'Lista aplicações ativas via CLI TrueNAS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Community', description: 'Acesse truenas.com/download-truenas-community-edition/.' },
      { title: 'Instalar em SSD boot', description: 'Instale o sistema operacional em um disco dedicado separado dos pools.' },
      { title: 'Criar pools e configurar apps', description: 'Acesse a interface web HTTPS para montar pools ZFS e instalar apps.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TNS',
    accentHex: '#0ea5e9',
    imageCaption: 'Appliance NAS corporativo OpenZFS com apps containerizados e VMs.',
    officialVideoChannelUrl: 'https://www.youtube.com/@TrueNAS',
    videos: makeHostVideos('TrueNAS SCALE', 'TrueNAS SCALE OpenZFS NAS', 'https://www.youtube.com/@TrueNAS', 'Canal oficial TrueNAS (@TrueNAS)'),
  },
  {
    id: 'openmediavault',
    position: 6,
    name: 'OpenMediaVault (OMV)',
    focus: 'Appliance NAS open-source modular baseado em Debian com baixo consumo e plugins para Docker Compose, ZFS e SnapRAID.',
    advantages: [
      { tag: 'Leve em hardware antigo', explanation: 'Excelente desempenho em mini-PCs, PCs reciclados e placas ARM.' },
      { tag: 'Flexibilidade total', explanation: 'EXT4, Btrfs, XFS, MergerFS, SnapRAID e OpenZFS via plugins oficiais.' },
      { tag: 'omv-extras', explanation: 'Adiciona Docker Compose UI, Portainer e utilitários avançados rapidamente.' }
    ],
    examples: 'NAS doméstico econômico, Servidor de mídia + Docker, File server SMB/NFS',
    detailedExamples: [
      { title: 'NAS Modular Debian', description: 'Combine discos de tamanhos diferentes com MergerFS + SnapRAID sem perda de performance.' },
      { title: 'Servidor de Mídia Silencioso', description: 'Execute OMV em um mini-PC silencioso com drives USB/SATA e Docker Compose gerenciado.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD Boot + Discos de dados',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes e Usuários Intermediários',
    subcategories: ['NAS', 'HomeServer', 'Estável'],
    repoUrl: 'https://github.com/openmediavault/openmediavault',
    downloadUrl: 'https://www.openmediavault.org/?page_id=77',
    implementationGuide: 'Instalação via ISO oficial baseada em Debian ou script de instalação sobre Debian limpo.',
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 30, personalUse: 100, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Configuração via console', command: 'omv-firstaid', description: 'Utilitário de recuperação de rede, portas e senhas web.' },
      { title: 'Atualizar pacotes OMV', command: 'omv-upgrade', description: 'Atualiza o sistema base e os módulos do OpenMediaVault.' },
      { title: 'Status dos serviços', command: 'monit status', description: 'Verifica saúde dos serviços monitorados pelo Monit.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO OMV', description: 'Acesse openmediavault.org e baixe a imagem ISO mais recente.' },
      { title: 'Instalar no disco de boot', description: 'Conclua a instalação guiada do Debian selecionando idioma e rede.' },
      { title: 'Instalar omv-extras', description: 'Acesse o painel web e instale o omv-extras para habilitar Docker Compose.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'OMV',
    accentHex: '#f59e0b',
    imageCaption: 'NAS open-source modular baseado em Debian com plugins para Docker e storage flexível.',
    videos: makeHostVideos('OpenMediaVault', 'OpenMediaVault OMV install tutorial'),
  },
  {
    id: 'yunohost-host',
    position: 7,
    name: 'YunoHost',
    focus: 'Plataforma host integrada baseada em Debian que simplifica auto-hospedagem com domínio, SSL, SSO e e-mail prontos.',
    advantages: [
      { tag: 'Tudo-em-um', explanation: 'Configura Nginx, Let’s Encrypt, DNS, LDAP/SSO e e-mail automaticamente.' },
      { tag: 'Diagnóstico integrado', explanation: 'Alerta problemas de DNS, portas, backups e segurança proativamente.' },
      { tag: 'Catálogo comunitário', explanation: 'Centenas de apps web pré-empacotados com atualização simples em um clique.' }
    ],
    examples: 'Servidor pessoal/coletivo de e-mail, Nextcloud, Blogs e ferramentas web',
    detailedExamples: [
      { title: 'Servidor Comunitário Completo', description: 'Hospede site, e-mail e nuvem privada com gestão única de usuários e SSO.' },
      { title: 'Nuvem Pessoal Sem Complicações', description: 'Tenha domínio próprio, certificados válidos e Nextcloud sem configurar Nginx na mão.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 16 GB Disco',
    hardwareRec: '4 GB RAM / 2 núcleos / 40 GB SSD',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes, Associações e Self-Hosters',
    subcategories: ['HomeServer', 'Estável', 'Automação'],
    repoUrl: 'https://github.com/YunoHost/yunohost',
    downloadUrl: 'https://yunohost.org/',
    implementationGuide: 'Disponível como ISO dedicada ou script de instalação sobre Debian limpo.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 25, personalUse: 98, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Rodar diagnóstico', command: 'sudo yunohost diagnosis run', description: 'Verifica saúde de DNS, portas e serviços.' },
      { title: 'Listar apps instalados', command: 'sudo yunohost app list', description: 'Exibe aplicações web ativas no host.' },
      { title: 'Fazer backup do sistema', command: 'sudo yunohost backup create', description: 'Gera arquivo de backup completo do YunoHost.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO YunoHost', description: 'Acesse yunohost.org/ e baixe imagem ou use o script de instalação.' },
      { title: 'Executar postinstall', description: 'Configure domínio principal (nohost.me ou próprio) e senha de admin.' },
      { title: 'Instalar apps', description: 'Abra o portal do usuário e adicione apps pela interface web.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'YNH',
    accentHex: '#14b8a6',
    imageCaption: 'Host integrado Debian com SSO, SSL automático, e-mail e loja de aplicativos.',
    videos: makeHostVideos('YunoHost', 'YunoHost self hosted server tutorial'),
  },
  {
    id: 'dockge-host',
    position: 8,
    name: 'Dockge',
    focus: 'Gerenciador e host de aplicações focado em Docker Compose criado por Louis Lam (autor do Uptime Kuma) com editor visual e terminal reativo.',
    advantages: [
      { tag: 'Docker Compose nativo', explanation: 'Não reinventa a roda: cada app é um diretório limpo com seu arquivo compose.yaml padrão.' },
      { tag: 'Editor interativo & logs', explanation: 'Edição YAML com autocompletar, visualização de status e logs em tempo real.' },
      { tag: 'Agentes remotos', explanation: 'Gerencie múltiplas instâncias do Docker a partir de uma única interface web unificada.' }
    ],
    examples: 'Gestão visual de stacks Compose, Homelab moderno, Servidor de microsserviços',
    detailedExamples: [
      { title: 'Hub Central Docker Compose', description: 'Centralize todos os seus stacks em /opt/stacks com conversão automática de comandos docker run.' },
      { title: 'Gerenciamento Multi-Host', description: 'Conecte agentes Dockge remotos em mini-PCs e servidores secundários no painel principal.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '2–4 GB RAM / 2 núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Desenvolvedores, Sysadmins e Homelabbers',
    subcategories: ['Containers', 'HomeServer', 'Moderno'],
    repoUrl: 'https://github.com/louislam/dockge',
    downloadUrl: 'https://dockge.kuma.pet/',
    installCommand: 'curl https://raw.githubusercontent.com/louislam/dockge/master/compose.yaml -o compose.yaml && docker compose up -d',
    implementationGuide: 'Inicie um único arquivo compose.yaml oficial e aponte para o diretório de stacks desejado.',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 30, personalUse: 100, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Subir Dockge', command: 'docker compose up -d', description: 'Inicia o container do Dockge na porta 5001.' },
      { title: 'Verificar stacks', command: 'ls -la /opt/stacks', description: 'Lista pastas de stacks gerenciadas pelo Dockge.' },
      { title: 'Logs do Dockge', command: 'docker logs -f dockge', description: 'Acompanha logs de eventos e webhooks do painel.' }
    ],
    installationSteps: [
      { title: 'Criar diretórios', description: 'Crie as pastas /opt/stacks e /opt/dockge no servidor.' },
      { title: 'Baixar compose.yaml', description: 'Obtenha o arquivo oficial com curl e configure volumes.' },
      { title: 'Acessar porta 5001', description: 'Abra http://<ip>:5001 e crie sua conta de administrador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'DCK',
    accentHex: '#10b981',
    imageCaption: 'Host e gerenciador reativo de Docker Compose com editor YAML e logs em tempo real.',
    videos: makeHostVideos('Dockge', 'Dockge docker compose manager tutorial homelab'),
  },
  {
    id: 'easypanel-host',
    position: 9,
    name: 'Easypanel',
    focus: 'Painel e host moderno de aplicações sobre Docker para implantar Node.js, Python, PHP, Ruby, bancos de dados e mais de 100 templates.',
    advantages: [
      { tag: 'PaaS completa e moderna', explanation: 'Deploy simplificado com SSL automático, subdomínios e proxy reverso Traefik integrado.' },
      { tag: 'Suporte a linguagens e DBs', explanation: 'Provisione PostgreSQL, MySQL, Redis, MongoDB e aplicações de código com zero fricção.' },
      { tag: 'Templates de 1 clique', explanation: 'Catálogo com mais de 100 apps populares prontos para produção e homelabs.' }
    ],
    examples: 'Hospedagem de múltiplos projetos, Substituição de cPanel/Heroku, Plataforma de microsserviços',
    detailedExamples: [
      { title: 'PaaS Pessoal para Projetos', description: 'Conecte repositórios Git com deploy automático e certificados SSL automáticos.' },
      { title: 'Hub de Bancos de Dados Isolados', description: 'Crie instâncias de banco com backups automatizados para S3 em interface elegante.' }
    ],
    hardwareMin: '2 GB RAM / 1 núcleo / 20 GB SSD',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD NVMe',
    difficulty: 'Fácil',
    targetAudience: 'Desenvolvedores Full Stack, Agências e Homelabbers',
    subcategories: ['Containers', 'Enterprise', 'Cloud-Native'],
    repoUrl: 'https://github.com/easypanel-io/easypanel',
    downloadUrl: 'https://easypanel.io/',
    installCommand: 'curl -sSL https://get.easypanel.io | sh',
    implementationGuide: 'Instalação com script shell oficial de linha única sobre Ubuntu 22.04/24.04 ou Debian 12.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 40, personalUse: 95, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar Easypanel', command: 'curl -sSL https://get.easypanel.io | sh', description: 'Instala o Docker e o daemon do Easypanel.' },
      { title: 'Verificar status', command: 'docker ps | grep easypanel', description: 'Confere se o container do painel está rodando.' },
      { title: 'Reiniciar serviço', command: 'docker restart easypanel', description: 'Reinicia o container mestre do Easypanel.' }
    ],
    installationSteps: [
      { title: 'Preparar VPS ou Servidor', description: 'Inicie uma máquina limpa com Ubuntu 22.04+ ou Debian 12.' },
      { title: 'Rodar script de instalação', description: 'Execute curl -sSL https://get.easypanel.io | sh no terminal.' },
      { title: 'Configurar domínio e apps', description: 'Acesse http://<ip>:3000 e configure certificados e aplicações.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'EPN',
    accentHex: '#6366f1',
    imageCaption: 'Painel moderno de hospedagem sobre Docker com SSL automático e templates.',
    videos: makeHostVideos('Easypanel', 'Easypanel docker server manager tutorial'),
  },
  {
    id: 'sandstorm-host',
    position: 10,
    name: 'Sandstorm.io',
    focus: 'Plataforma de hospedagem de aplicações web open-source focada em segurança extrema com sandboxing granular baseado em capacidades (Grains).',
    advantages: [
      { tag: 'Isolamento por grão (Grain)', explanation: 'Cada documento ou instância de app roda em sandbox estrita sem acesso cruzado a dados.' },
      { tag: 'Segurança baseada em capacidades', explanation: 'Sem senhas compartilhadas: compartilhamento seguro via links criptografados e permissões finas.' },
      { tag: 'Sandstorm App Market', explanation: 'Instale Etherpad, Wekan, Davros, Rocket.Chat e dezenas de ferramentas de produtividade.' }
    ],
    examples: 'Colaboração segura em equipe, Nuvem privada à prova de invasão, Documentos confidenciais',
    detailedExamples: [
      { title: 'Workspace Ultra-Seguro', description: 'Hospede documentos e tarefas onde falhas de um app não comprometem os outros documentos.' },
      { title: 'Colaboração com Clientes', description: 'Compartilhe quadros e notas com links de acesso com permissão de leitura/escrita específica.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4 GB RAM / 2 núcleos / SSD 40 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Equipes preocupadas com Segurança, Admins e ONGs',
    subcategories: ['Segurança', 'HomeServer', 'OpenSource'],
    repoUrl: 'https://github.com/sandstorm-io/sandstorm',
    downloadUrl: 'https://sandstorm.io/install',
    installCommand: 'curl https://install.sandstorm.io | bash',
    implementationGuide: 'Instalação automática via script oficial para sistemas Linux x86_64.',
    applicabilityMetrics: { enterpriseReady: 78, researchFocus: 65, personalUse: 90, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta (Grains)' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar Sandstorm', command: 'curl https://install.sandstorm.io | bash', description: 'Script guiado de instalação e setup de domínio.' },
      { title: 'Status do servidor', command: 'sudo sandstorm status', description: 'Verifica saúde dos serviços e sandboxes.' },
      { title: 'Reiniciar Sandstorm', command: 'sudo sandstorm restart', description: 'Reinicia o daemon mestre do Sandstorm.' }
    ],
    installationSteps: [
      { title: 'Executar instalador', description: 'Rode curl https://install.sandstorm.io | bash como root.' },
      { title: 'Escolher domínio', description: 'Configure domínio personalizado ou use o subdomínio gratuito sandcats.io.' },
      { title: 'Instalar apps do Market', description: 'Abra a interface web e instale apps com isolamento granular.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'SND',
    accentHex: '#ec4899',
    imageCaption: 'Host de aplicações focado em segurança com sandboxing granular por documento.',
    videos: makeHostVideos('Sandstorm io', 'Sandstorm io secure self hosting tutorial'),
  },
  {
    id: 'runtipi-host',
    position: 11,
    name: 'RunTipi (Tipi)',
    focus: 'Home server manager moderno e leve baseado em Docker com interface responsiva e loja de apps de um clique.',
    advantages: [
      { tag: 'Interface moderna e limpa', explanation: 'Painel visual extremamente rápido e responsivo para desktop e smartphone.' },
      { tag: 'App Store com mais de 150 apps', explanation: 'Nextcloud, Vaultwarden, AdGuard, Plex, ferramentas de IA e muito mais.' },
      { tag: 'Reverse proxy Traefik embutido', explanation: 'Gera certificados SSL automáticos e gerencia portas internamente.' }
    ],
    examples: 'Home server em mini-PC ou VPS, Nuvem pessoal moderna, Lab de testes',
    detailedExamples: [
      { title: 'Painel de Apps Pessoal', description: 'Gerencie dezenas de containers com controle de um clique para iniciar, pausar e atualizar.' },
      { title: 'Acesso Remoto Seguro', description: 'Exponha apenas os apps desejados com certificados HTTPS automáticos.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4–8 GB RAM / 4 núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Homelabbers',
    subcategories: ['HomeServer', 'Containers', 'Moderno'],
    repoUrl: 'https://github.com/runtipi/runtipi',
    downloadUrl: 'https://runtipi.com/',
    installCommand: 'curl -L https://setup.runtipi.com | bash',
    implementationGuide: 'Instalação em um único comando shell em sistemas Ubuntu ou Debian limpos.',
    applicabilityMetrics: { enterpriseReady: 30, researchFocus: 15, personalUse: 100, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar RunTipi', command: 'curl -L https://setup.runtipi.com | bash', description: 'Script oficial de instalação rápida.' },
      { title: 'Iniciar painel', command: './runtipi-cli start', description: 'Inicia os containers do gerenciador RunTipi.' },
      { title: 'Parar serviços', command: './runtipi-cli stop', description: 'Encerra o painel e os aplicativos.' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'Prepare seu servidor Linux com Docker e Docker Compose.' },
      { title: 'Rodar instalador', description: 'Execute o comando de instalação oficial no terminal.' },
      { title: 'Acessar painel', description: 'Abra http://<ip-do-servidor> no navegador e crie seu usuário.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TPI',
    accentHex: '#f43f5e',
    imageCaption: 'Home server manager moderno sobre Docker com interface limpa e Traefik.',
    videos: makeHostVideos('RunTipi', 'RunTipi home server app store docker'),
  },
  {
    id: 'cosmos-host',
    position: 12,
    name: 'Cosmos Cloud',
    focus: 'Servidor de nuvem pessoal seguro que combina gerenciador de apps Docker, reverse proxy inteligente e VPN mesh anti-ataques.',
    advantages: [
      { tag: 'Foco forte em segurança', explanation: 'Proteção anti-bot, anti-DDoS, 2FA, rate limiting e isolamento de rede nativos.' },
      { tag: 'Cosmos Market', explanation: 'Loja com dezenas de apps com checagens de segurança antes da instalação.' },
      { tag: 'VPN Constellation', explanation: 'Rede mesh segura ponto a ponto integrada para conectar seus dispositivos.' }
    ],
    examples: 'Exposição segura de serviços na internet, Home server protegido, Homelab seguro',
    detailedExamples: [
      { title: 'Servidor Doméstico Seguro na Web', description: 'Exponha serviços na internet com proteção nativa contra força bruta e bots.' },
      { title: 'Acesso P2P sem Abrir Portas', description: 'Conecte computadores e celulares com a VPN Constellation sem expor portas no roteador.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4–8 GB RAM / 4 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Homelabbers focados em Segurança e Sysadmins',
    subcategories: ['HomeServer', 'Segurança', 'Containers'],
    repoUrl: 'https://github.com/azukaar/Cosmos-Server',
    downloadUrl: 'https://cosmos-cloud.io/',
    installCommand: 'docker run -d --network host --privileged --name cosmos-server -v /var/run/docker.sock:/var/run/docker.sock -v /:/mnt/host -v /var/lib/cosmos:/config azukaar/cosmos-server:latest',
    implementationGuide: 'Instale rodando o container Docker oficial com acesso ao socket Docker e privilégios de rede.',
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 35, personalUse: 98, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Subir Cosmos Server', command: 'docker run -d --network host --privileged --name cosmos-server -v /var/run/docker.sock:/var/run/docker.sock -v /:/mnt/host -v /var/lib/cosmos:/config azukaar/cosmos-server:latest', description: 'Inicia o container do Cosmos Server.' },
      { title: 'Ver logs de segurança', command: 'docker logs -f cosmos-server', description: 'Acompanha bloqueios de IP e tráfego de proxy.' },
      { title: 'Reiniciar serviço', command: 'docker restart cosmos-server', description: 'Reinicia o container mestre.' }
    ],
    installationSteps: [
      { title: 'Instalar Docker', description: 'Certifique-se de ter Docker ativo no sistema operacional.' },
      { title: 'Rodar container Cosmos', description: 'Execute o comando docker run oficial em modo host.' },
      { title: 'Concluir assistente', description: 'Acesse http://<ip-do-servidor> e configure a chave mestre.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CSM',
    accentHex: '#a855f7',
    imageCaption: 'Nuvem pessoal segura com reverse proxy, proteção anti-ataque e VPN mesh.',
    videos: makeHostVideos('Cosmos Cloud', 'Cosmos Cloud self hosted secure server'),
  },
  {
    id: 'startos',
    position: 13,
    name: 'StartOS (Start9)',
    focus: 'Sistema operacional soberano para servidores pessoais focado em privacidade absoluta, nós Bitcoin, Tor nativo e backups criptografados.',
    advantages: [
      { tag: 'Soberania digital', explanation: 'Sem dependência de nuvens públicas; todo o tráfego é roteado por Tor/WireGuard nativos.' },
      { tag: 'Start9 Registry', explanation: 'Loja com apps auditados rigorosamente (Bitcoin, Lightning, Nostr, Vaultwarden, Nextcloud).' },
      { tag: 'ZFS nativo', explanation: 'Sistema de arquivos OpenZFS com espelhamento de disco e criptografia de volume.' }
    ],
    examples: 'Servidor soberano de privacidade, Nó Bitcoin e Lightning dedicado, Nuvem sem vigilância',
    detailedExamples: [
      { title: 'Nó Soberano Completo', description: 'Execute nó completo de Bitcoin com Mempool e servidor Electrum sem risco de vazamento de dados.' },
      { title: 'Cofre Pessoal Privado', description: 'Hospede Vaultwarden e Nextcloud acessíveis exclusivamente via rede Tor ou WireGuard.' }
    ],
    hardwareMin: '4 GB RAM / x86_64 ou Raspberry Pi 4/5 / 64 GB SSD',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD NVMe 1 TB+',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Soberania, Usuários Bitcoin e Privacidade',
    subcategories: ['HomeServer', 'Segurança', 'ZFS'],
    repoUrl: 'https://github.com/Start9Labs/start-os',
    downloadUrl: 'https://start9.com/startos/download',
    implementationGuide: 'Instalação via imagem ISO x86_64 dedicada ou imagem pronta para Raspberry Pi.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 40, personalUse: 100, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Média (Tor)', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'CLI do StartOS', command: 'start-cli info', description: 'Consulta informações do sistema soberano.' },
      { title: 'Verificar status Tor', command: 'start-cli net tor status', description: 'Checa status dos serviços onion e conexões.' },
      { title: 'Backup manual', command: 'start-cli backup create', description: 'Dispara rotina de backup criptografado.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem', description: 'Acesse start9.com e baixe a imagem para PC x86 ou Raspberry Pi.' },
      { title: 'Gravar em drive de boot', description: 'Grave no disco de destino usando balenaEtcher.' },
      { title: 'Setup inicial', description: 'Conecte ao IP local e crie sua chave mestre de recuperação.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'STR',
    accentHex: '#f59e0b',
    imageCaption: 'Sistema operacional soberano de privacidade com ZFS, Tor e nós Bitcoin.',
    videos: makeHostVideos('StartOS', 'StartOS Start9 self hosting private server'),
  },
  {
    id: 'home-assistant-os',
    position: 14,
    name: 'Home Assistant OS (HAOS)',
    focus: 'Appliance Linux dedicado à automação residencial com Supervisor integrado, add-ons em um clique e backups automáticos.',
    advantages: [
      { tag: 'Supervisor + Add-ons', explanation: 'Instale Mosquitto, Zigbee2MQTT, Frigate e Node-RED com facilidade e isolamento.' },
      { tag: 'Imagens prontas', explanation: 'Imagens dedicadas OVA, QCOW2, VMDK para Proxmox/KVM e imagens prontas para SBCs.' },
      { tag: 'Updates OTA coordenados', explanation: 'Atualizações integradas e testadas para o Core, Supervisor e sistema base.' }
    ],
    examples: 'Automação residencial local, VM dedicada no Proxmox, Raspberry Pi 4/5',
    detailedExamples: [
      { title: 'Hub de Casa Inteligente', description: 'Passe dongle Zigbee/Thread via USB para uma VM HAOS isolada e controle toda a casa.' },
      { title: 'Central de Câmeras com IA Local', description: 'Execute o Frigate NVR com acelerador Google Coral USB para detecção de objetos.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 32 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD 64 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Casa Inteligente e Homelabbers',
    subcategories: ['HomeServer', 'Imutável', 'Edge'],
    repoUrl: 'https://github.com/home-assistant/operating-system',
    downloadUrl: 'https://www.home-assistant.io/installation/',
    implementationGuide: 'Escolha a imagem adequada ao seu hardware ou hipervisor (Proxmox/KVM/VirtualBox/RPi).',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 25, personalUse: 100, edgeComputing: 90 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Informações do host', command: 'ha info', description: 'CLI nativa do Home Assistant OS.' },
      { title: 'Logs do core', command: 'ha core logs', description: 'Exibe logs em tempo real do Home Assistant Core.' },
      { title: 'Gerar backup', command: 'ha backup new --name "manual_backup"', description: 'Cria snapshot completo do sistema e add-ons.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem oficial', description: 'Acesse home-assistant.io/installation/ e selecione seu formato.' },
      { title: 'Importar VM ou gravar SD', description: 'Importe no Proxmox ou grave no cartão SD/NVMe.' },
      { title: 'Conectar ao assistente', description: 'Acesse http://homeassistant.local:8123 após o boot inicial.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'HAO',
    accentHex: '#0ea5e9',
    imageCaption: 'Appliance Linux otimizado para automação residencial e add-ons locais.',
    videos: makeHostVideos('Home Assistant OS', 'Home Assistant OS Proxmox VM install'),
  },
  {
    id: 'synology-dsm-host',
    position: 15,
    name: 'Synology DSM (Container Manager)',
    focus: 'Sistema operacional NAS corporativo e doméstico de referência com Synology Hybrid RAID (SHR), Btrfs e Container Manager integrado.',
    advantages: [
      { tag: 'Synology Hybrid RAID (SHR)', explanation: 'Gerenciamento automático de tolerância a falhas que permite misturar discos de tamanhos variados.' },
      { tag: 'Container Manager robusto', explanation: 'Execute containers Docker e projetos Docker Compose diretamente pela interface gráfica do DSM.' },
      { tag: 'Ecossistema Active Backup', explanation: 'Suíte gratuita para fazer backup completo de PCs, servidores, VMs e contas Microsoft 365/Google.' }
    ],
    examples: 'Storage corporativo de backup, Servidor de mídia familiar, Hospedagem de microsserviços',
    detailedExamples: [
      { title: 'Servidor Central de Backup Empresarial', description: 'Faça backup centralizado sem custos de licença de dezenas de estações de trabalho e VMs.' },
      { title: 'Nuvem Privada com Synology Drive', description: 'Sincronização contínua de arquivos e fotos com versionamento em sistema de arquivos Btrfs.' }
    ],
    hardwareMin: '2 GB RAM / Processador x86 ou ARM / Hardware Synology ou Loader compatível',
    hardwareRec: '8–32 GB RAM / Processador x86_64 / Cache NVMe + HDDs SHR-2',
    difficulty: 'Muito fácil',
    targetAudience: 'Empresas, Profissionais Criativos e Famílias',
    subcategories: ['NAS', 'Enterprise', 'Containers'],
    repoUrl: 'https://www.synology.com/dsm',
    downloadUrl: 'https://www.synology.com/support/download',
    implementationGuide: 'Instalado de fábrica em hardware Synology ou via bootloader comunitário (Arc Loader / RR) em PCs x86.',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 30, personalUse: 100, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar containers', command: 'sudo docker ps', description: 'Exibe containers rodando via Container Manager.' },
      { title: 'Status do volume Btrfs', command: 'sudo btrfs filesystem show', description: 'Verifica saúde e capacidade dos volumes SHR.' },
      { title: 'Informações do DSM', command: 'cat /etc.defaults/VERSION', description: 'Exibe versão detalhada do DiskStation Manager.' }
    ],
    installationSteps: [
      { title: 'Conectar dispositivo na rede', description: 'Conecte o hardware Synology ao roteador via cabo ethernet.' },
      { title: 'Localizar com Synology Assistant', description: 'Acesse find.synology.com no navegador da rede local.' },
      { title: 'Instalar DSM e criar pool', description: 'Siga o assistente de formatação SHR e crie sua conta de administrador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'DSM',
    accentHex: '#2563eb',
    imageCaption: 'Sistema NAS referência mundial com SHR, Btrfs e suíte completa de produtividade.',
    videos: makeHostVideos('Synology DSM', 'Synology DSM 7 container manager docker tutorial'),
  },
  {
    id: 'qnap-qts-host',
    position: 16,
    name: 'QNAP QTS / QuTS hero',
    focus: 'Sistema operacional NAS avançado com ZFS (QuTS hero) ou ext4/Qtier (QTS), Container Station (Docker/LXC) e Virtualization Station.',
    advantages: [
      { tag: 'ZFS em QuTS hero', explanation: 'Desduplicação e compressão de dados em tempo real com autocorreção de blocos corrompidos.' },
      { tag: 'Container Station', explanation: 'Suporte conjunto a containers Docker, LXC e templates prontos do DockerHub e Docker Compose.' },
      { tag: 'Virtualization Station', explanation: 'Execute máquinas virtuais completas Windows e Linux com passthrough de hardware e snapshots.' }
    ],
    examples: 'Storage corporativo de alta performance, Edição de vídeo em rede 10GbE/Thunderbolt, Lab de VMs',
    detailedExamples: [
      { title: 'Storage de Edição 10GbE', description: 'Sirva pools ZFS ultra-rápidos com compressão inline para equipes de vídeo e design.' },
      { title: 'Appliance Híbrido VMs + Containers', description: 'Rode simultaneamente serviços Docker na Container Station e VMs legadas na Virtualization Station.' }
    ],
    hardwareMin: '4 GB RAM / Processador x86_64 / Hardware QNAP compatível',
    hardwareRec: '32–128 GB ECC RAM / Intel Xeon ou AMD Ryzen / SSD NVMe ZFS',
    difficulty: 'Fácil',
    targetAudience: 'Empresas, Produtoras de Conteúdo e Power Users',
    subcategories: ['NAS', 'Enterprise', 'ZFS'],
    repoUrl: 'https://www.qnap.com/qts',
    downloadUrl: 'https://www.qnap.com/download',
    implementationGuide: 'Instalado em hardware QNAP; versões QuTS hero requerem hardware x86 e memória RAM adequada para ZFS.',
    applicabilityMetrics: { enterpriseReady: 95, researchFocus: 45, personalUse: 90, edgeComputing: 60 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Listar containers ativos', command: 'docker ps', description: 'Exibe containers da Container Station.' },
      { title: 'Status dos pools de storage', command: 'qcli_storage -d', description: 'Exibe detalhes de pools e volumes do QNAP.' },
      { title: 'Status da memória', command: 'free -m', description: 'Verifica consumo de RAM e ARC cache.' }
    ],
    installationSteps: [
      { title: 'Conectar NAS e discos', description: 'Insira os discos rígidos e conecte à rede local.' },
      { title: 'Acessar Qfinder Pro', description: 'Use o utilitário Qfinder ou acesse o IP pelo navegador.' },
      { title: 'Configurar QuTS/QTS', description: 'Escolha ZFS ou ext4, inicialize o pool e instale o Container Station.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'QTS',
    accentHex: '#0284c7',
    imageCaption: 'Sistema NAS avançado com ZFS, desduplicação inline, Docker e VMs.',
    videos: makeHostVideos('QNAP QTS', 'QNAP QTS QuTS hero container station tutorial'),
  },
  {
    id: 'asustor-adm-host',
    position: 17,
    name: 'Asustor ADM',
    focus: 'Sistema operacional NAS intuitivo com App Central, integração Portainer/Docker CE, snapshots Btrfs e central multimídia 4K.',
    advantages: [
      { tag: 'App Central com mais de 300 apps', explanation: 'Instalação com um clique de Plex, Nextcloud, Docker, Portainer e transmissões.' },
      { tag: 'Btrfs com Snapshot Center', explanation: 'Proteção contra ransomware com até 256 snapshots programados e reversão instantânea.' },
      { tag: 'Conectividade EZ-Connect', explanation: 'Acesso remoto fácil e seguro através de nuvem própria sem abrir portas manuais.' }
    ],
    examples: 'Central de mídia doméstica, NAS silencioso para escritório, Servidor de download e streaming',
    detailedExamples: [
      { title: 'Home Theater PC e NAS', description: 'Conecte saída HDMI à TV e use o ADM como centro de entretenimento com Plex e KODI.' },
      { title: 'Servidor Docker de Baixo Custo', description: 'Instale Portainer via App Central e gerencie microsserviços com interface amigável.' }
    ],
    hardwareMin: '2 GB RAM / Processador x86 ou ARM / Hardware ASUSTOR',
    hardwareRec: '8–16 GB RAM / Processador Intel/AMD x86 / SSD M.2 Cache + HDDs',
    difficulty: 'Fácil',
    targetAudience: 'Usuários Domésticos, Gamers e Pequenos Escritórios',
    subcategories: ['NAS', 'HomeServer', 'Containers'],
    repoUrl: 'https://www.asustor.com/adm',
    downloadUrl: 'https://www.asustor.com/service/downloads',
    implementationGuide: 'Instalado em hardware ASUSTOR utilizando o instalador web ASUSTOR Control Center.',
    applicabilityMetrics: { enterpriseReady: 70, researchFocus: 25, personalUse: 98, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Verificar containers Docker', command: 'docker ps', description: 'Lista containers ativos no ASUSTOR.' },
      { title: 'Status do RAID', command: 'cat /proc/mdstat', description: 'Verifica integridade do array de discos.' },
      { title: 'Versão do ADM', command: 'cat /etc/nas.conf', description: 'Exibe configurações e versão do ADM.' }
    ],
    installationSteps: [
      { title: 'Conectar dispositivo', description: 'Insira os discos e conecte o cabo de rede.' },
      { title: 'Iniciar pelo navegador', description: 'Acesse start.asustor.com e localize o NAS na rede.' },
      { title: 'Instalar ADM', description: 'Siga o assistente de inicialização e instale os apps recomendados.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ADM',
    accentHex: '#06b6d4',
    imageCaption: 'Sistema operacional NAS com App Central, Portainer e snapshots Btrfs.',
    videos: makeHostVideos('Asustor ADM', 'Asustor ADM NAS setup portainer docker'),
  },
  {
    id: 'terramaster-tos-host',
    position: 18,
    name: 'TerraMaster TOS 6',
    focus: 'Nova geração do sistema operacional NAS da TerraMaster com kernel Linux 6.x, sistema TRAID flexível, Docker Manager e snapshots.',
    advantages: [
      { tag: 'TRAID (TerraMaster RAID)', explanation: 'Gerencia dinamicamente discos de capacidades desiguais com redundância e expansão simples.' },
      { tag: 'Segurança reforçada no TOS 6', explanation: 'Isolamento de privilégios de sistema, verificação OTP e firewall integrado de aplicação.' },
      { tag: 'Docker Manager atualizado', explanation: 'Interface gráfica moderna para criação e gestão de containers e stacks Compose.' }
    ],
    examples: 'NAS doméstico de alta velocidade, Storage de backup de fotos e vídeos, Servidor de arquivos',
    detailedExamples: [
      { title: 'Armazenamento Familiar com TRAID', description: 'Aproveite discos antigos de tamanhos diferentes com redundância e proteção automática.' },
      { title: 'Servidor de Mídia Docker', description: 'Suba Jellyfin, qBittorrent e Radarr gerenciados pelo painel Docker do TOS 6.' }
    ],
    hardwareMin: '2 GB RAM / Processador x86 ou ARM / Hardware TerraMaster',
    hardwareRec: '8–32 GB RAM / Processador Intel multi-core / SSD NVMe + HDDs TRAID',
    difficulty: 'Fácil',
    targetAudience: 'Homelabbers, Fotógrafos e Pequenas Empresas',
    subcategories: ['NAS', 'HomeServer', 'Containers'],
    repoUrl: 'https://www.terra-master.com/tos',
    downloadUrl: 'https://support.terra-master.com/download/',
    implementationGuide: 'Instalação via web assistida através do utilitário TNAS desktop ou endereço IP direto.',
    applicabilityMetrics: { enterpriseReady: 68, researchFocus: 25, personalUse: 98, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status dos containers', command: 'docker ps', description: 'Lista containers do Docker Manager.' },
      { title: 'Verificar volumes TRAID', command: 'df -h', description: 'Exibe espaço livre e pontos de montagem do TOS.' },
      { title: 'Uso de memória', command: 'free -h', description: 'Confere uso de memória do sistema.' }
    ],
    installationSteps: [
      { title: 'Instalar discos e ligar', description: 'Insira as unidades SATA/NVMe no chassi TerraMaster.' },
      { title: 'Abrir TNAS.local', description: 'Acesse http://tnas.local ou use o assistente TNAS desktop.' },
      { title: 'Instalar TOS 6', description: 'Instale a versão mais recente do TOS e crie seu pool TRAID.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TOS',
    accentHex: '#0ea5e9',
    imageCaption: 'Sistema NAS moderno com TRAID flexível, kernel Linux 6 e Docker Manager.',
    videos: makeHostVideos('TerraMaster TOS', 'TerraMaster TOS 6 review setup tutorial'),
  },
  {
    id: 'nextcloud-aio',
    position: 19,
    name: 'Nextcloud All-in-One (AIO)',
    focus: 'Host oficial integrado do Nextcloud reunindo arquivos, fotos, Office, Talk, backups Borg e atualizações em um único painel.',
    advantages: [
      { tag: 'Stack oficial completa', explanation: 'Inclui Collabora/OnlyOffice, Talk, Imaginary, Redis e ClamAV pré-integrados.' },
      { tag: 'Backups Borg integrados', explanation: 'Backup incremental criptografado gerenciado direto pela interface master.' },
      { tag: 'Updates simplificados', explanation: 'Atualização coordenada de todos os containers dependentes com verificação de integridade.' }
    ],
    examples: 'Nuvem privada empresarial/familiar, Substituto Google Drive/Workspace',
    detailedExamples: [
      { title: 'Workspace Privado Completo', description: 'Hospede documentos, vídeo-chamadas e sincronização de fotos em um só host.' },
      { title: 'Hub Colaborativo de Equipe', description: 'Edição simultânea de planilhas e textos com permissões granulares de compartilhamento.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 40 GB Disco',
    hardwareRec: '8–16 GB RAM / 4+ núcleos / SSD NVMe',
    difficulty: 'Médio',
    targetAudience: 'PMEs, Equipes e Homelabbers',
    subcategories: ['HomeServer', 'Containers', 'Enterprise'],
    repoUrl: 'https://github.com/nextcloud/all-in-one',
    downloadUrl: 'https://github.com/nextcloud/all-in-one',
    implementationGuide: 'Implantado via Docker Compose oficial (requer domínio e HTTPS válidos ou proxy reverso).',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 25, personalUse: 96, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Subir Mastercontainer', command: 'docker run --sig-proxy=false --name nextcloud-aio-mastercontainer --restart always -p 8080:8080 -v nextcloud_aio_mastercontainer:/mnt/docker-aio-config -v /var/run/docker.sock:/var/run/docker.sock:ro nextcloud/all-in-one:latest', description: 'Inicia painel mestre Nextcloud AIO.' },
      { title: 'Verificar status dos containers AIO', command: 'docker ps --filter "name=nextcloud-aio"', description: 'Lista todos os containers da stack AIO.' },
      { title: 'Logs do mastercontainer', command: 'docker logs -f nextcloud-aio-mastercontainer', description: 'Acompanha logs de instalação e updates.' }
    ],
    installationSteps: [
      { title: 'Apontar domínio DNS', description: 'Configure registro A/AAAA apontando para o IP do servidor.' },
      { title: 'Iniciar Mastercontainer', description: 'Execute o comando docker run oficial na porta 8080.' },
      { title: 'Concluir assistente web', description: 'Acesse https://<ip>:8080 e ative os módulos Collabora, Talk e Borg.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'NCA',
    accentHex: '#0284c7',
    imageCaption: 'Suíte oficial Nextcloud AIO com Office, Talk, backups Borg e updates integrados.',
    videos: makeHostVideos('Nextcloud AIO', 'Nextcloud All in One Docker setup'),
  },
  {
    id: 'cloudron',
    position: 20,
    name: 'Cloudron',
    focus: 'Plataforma completa de servidor de aplicativos turn-key com gerenciamento de DNS, servidor de e-mail integrado e loja com mais de 150 apps.',
    advantages: [
      { tag: 'Gerenciamento de e-mail e DNS', explanation: 'Configura MX, SPF, DKIM, DMARC e registros DNS automaticamente.' },
      { tag: 'Backups automáticos em nível de app', explanation: 'Snapshots diários para S3, Wasabi ou Google Cloud com restauração em 1 clique.' },
      { tag: 'Atualizações sem falhas', explanation: 'Containers imutáveis mantidos por equipe dedicada com rollback automático.' }
    ],
    examples: 'Servidor completo de empresa, Nuvem de serviços autônomos, Homelab corporativo',
    detailedExamples: [
      { title: 'Infraestrutura Completa de PME', description: 'Suba Nextcloud, GitLab, WordPress e servidor de e-mail completo com SSO integrado.' },
      { title: 'Hospedagem de Apps com Backup Externo', description: 'Execute ferramentas com backups automáticos criptografados salvos no Backblaze B2.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD 80 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Pequenas Empresas, Startups e Sysadmins',
    subcategories: ['Enterprise', 'Containers', 'Automação'],
    repoUrl: 'https://git.cloudron.io/cloudron',
    downloadUrl: 'https://cloudron.io/get.html',
    installCommand: 'curl -sSL https://cloudron.io/install.sh | sudo bash',
    implementationGuide: 'Instalação oficial em servidor limpo com Ubuntu 22.04 LTS ou 24.04 LTS.',
    applicabilityMetrics: { enterpriseReady: 96, researchFocus: 35, personalUse: 90, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar Cloudron', command: 'curl -sSL https://cloudron.io/install.sh | sudo bash', description: 'Executa o script de instalação oficial no Ubuntu.' },
      { title: 'Status dos serviços', command: 'cloudron-support --status', description: 'Verifica saúde do painel e dos containers.' },
      { title: 'Reiniciar Cloudron', command: 'systemctl restart box', description: 'Reinicia o serviço mestre de orquestração.' }
    ],
    installationSteps: [
      { title: 'Instalar Ubuntu Server', description: 'Inicie uma máquina limpa com Ubuntu 22.04 ou 24.04 LTS.' },
      { title: 'Executar script Cloudron', description: 'Rode o instalador shell oficial e aguarde a conclusão.' },
      { title: 'Configurar domínio e DNS', description: 'Abra o navegador no IP indicado e vincule seu provedor de DNS.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CLD',
    accentHex: '#3b82f6',
    imageCaption: 'Plataforma turn-key completa com DNS automático, e-mail integrado e loja de apps.',
    videos: makeHostVideos('Cloudron', 'Cloudron install tutorial self hosting apps'),
  },
  {
    id: 'cozy-cloud-host',
    position: 21,
    name: 'Cozy Cloud (Cozy OS)',
    focus: 'Plataforma e host de nuvem pessoal open-source francesa focada em unificação de dados privados, agregador bancário, documentos e senhas.',
    advantages: [
      { tag: 'Nuvem pessoal integrada', explanation: 'Reúne arquivos (Cozy Drive), gerenciador de senhas (Cozy Pass) e agregador de faturas.' },
      { tag: 'Conectores automáticos', explanation: 'Conecta-se a provedores de energia, telecomunicações e bancos para baixar faturas automaticamente.' },
      { tag: 'Privacidade e soberania', explanation: 'Código 100% aberto em conformidade rigorosa com RGPD/GDPR sem rastreamento comercial.' }
    ],
    examples: 'Central pessoal de finanças e documentos, Nuvem familiar soberana, Armazenamento privado',
    detailedExamples: [
      { title: 'Arquivo Pessoal Automatizado', description: 'Conecte suas contas de consumo e centralize recibos e notas fiscais sem download manual.' },
      { title: 'Nuvem Pessoal com Cozy Pass', description: 'Sincronize senhas e arquivos em computadores e celulares com criptografia segura.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4 GB RAM / 2–4 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Famílias, Profissionais e Entusiastas de Privacidade',
    subcategories: ['HomeServer', 'OpenSource', 'Segurança'],
    repoUrl: 'https://github.com/cozy/cozy-stack',
    downloadUrl: 'https://cozy.io/en/download/',
    implementationGuide: 'Instalação via pacotes oficiais Debian/Ubuntu ou container Docker oficial da Cozy Stack.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 35, personalUse: 100, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: false, upload: true, cli: true },
    commands: [
      { title: 'Instalar Cozy Stack via Docker', command: 'docker run -d --name cozy-stack -p 8080:8080 -v /etc/cozy:/etc/cozy cozy/cozy-stack', description: 'Inicia o container da Cozy Stack.' },
      { title: 'Criar instância de usuário', command: 'cozy-stack instances add-disk --apps drive,pass,notes meudominio.local', description: 'Provisiona nova instância com apps habilitados.' },
      { title: 'Verificar status da stack', command: 'cozy-stack status', description: 'Checa saúde da stack e do banco CouchDB.' }
    ],
    installationSteps: [
      { title: 'Instalar CouchDB e Cozy Stack', description: 'Instale o banco CouchDB e a cozy-stack via repositórios oficiais.' },
      { title: 'Gerar chaves e instâncias', description: 'Execute o comando cozy-stack instances para criar seu espaço pessoal.' },
      { title: 'Conectar apps mobile/desktop', description: 'Baixe os clientes Cozy para Android, iOS, Windows e Mac.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CZY',
    accentHex: '#0ea5e9',
    imageCaption: 'Nuvem pessoal integrada com agregador de faturas, senhas e drive privativo.',
    videos: makeHostVideos('Cozy Cloud', 'Cozy Cloud self hosted personal cloud install'),
  },
  {
    id: 'arc-loader-nas',
    position: 22,
    name: 'Arc Loader / RR (DSM Loader)',
    focus: 'Bootloader modular open-source automatizado que permite instalar e executar o Synology DSM em qualquer hardware x86 bare-metal ou máquina virtual.',
    advantages: [
      { tag: 'Compatibilidade de hardware', explanation: 'Injeta módulos de kernel e drivers SATA, SAS, HBA, NVMe e placas de rede 2.5G/10G automaticamente.' },
      { tag: 'Interface amigável TUI/Web', explanation: 'Assistente visual na inicialização para escolher modelo (DS918+, DS3622xs+, SA6400) e versão do DSM.' },
      { tag: 'Atualizações seguras OTA', explanation: 'Permite atualizar versões minor do DSM e do loader diretamente pela internet.' }
    ],
    examples: 'Homelab com Synology DSM em PC comum, Virtualização de DSM no Proxmox/ESXi, NAS DIY',
    detailedExamples: [
      { title: 'DSM em Mini-PC N100/N305', description: 'Transforme um mini-PC econômico em um NAS Synology veloz com suporte a transcodificação QuickSync.' },
      { title: 'VM DSM no Proxmox VE', description: 'Rode o Synology DSM virtualizado com discos físicos em passthrough e backups no Proxmox Backup Server.' }
    ],
    hardwareMin: '2 GB RAM / Processador x86_64 / Pen Drive USB ou Disco Virtual',
    hardwareRec: '8–32 GB RAM / Intel 8ª Geração+ ou AMD Ryzen / SSD NVMe + HDDs SATA',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers, Entusiastas de DIY e Usuários Avançados',
    subcategories: ['NAS', 'Custom', 'Hipervisor Base'],
    repoUrl: 'https://github.com/AuxXxilium/arc',
    downloadUrl: 'https://github.com/AuxXxilium/arc/releases',
    implementationGuide: 'Grave a imagem IMG do Arc Loader em um pendrive ou disco virtual; configure modelo e addons no menu de boot.',
    applicabilityMetrics: { enterpriseReady: 60, researchFocus: 45, personalUse: 100, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Acessar menu de configuração', command: 'arc-config', description: 'Abre o menu TUI do loader para alterar patches e modelo.' },
      { title: 'Atualizar addons e módulos', command: 'arc-update', description: 'Baixa correções e novos drivers da comunidade.' },
      { title: 'Reiniciar no DSM', command: 'reboot', description: 'Reinicia o hardware direto para o bootloader do DSM.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem Arc Loader', description: 'Acesse o repositório github.com/AuxXxilium/arc/releases e baixe o arquivo .img.zip.' },
      { title: 'Gravar no pendrive', description: 'Use balenaEtcher para gravar no pen drive ou anexe como disco no Proxmox.' },
      { title: 'Escolher modelo e instalar DSM', description: 'Dê boot, selecione o modelo desejado (ex: SA6400) e instale o arquivo .pat oficial.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ARC',
    accentHex: '#8b5cf6',
    imageCaption: 'Bootloader modular moderno para executar o Synology DSM em qualquer PC ou VM.',
    videos: makeHostVideos('Arc Loader DSM', 'Arc loader RR Synology DSM install tutorial proxmox'),
  },
  {
    id: 'hexos',
    position: 23,
    name: 'HexOS',
    focus: 'Sistema host de armazenamento moderno desenvolvido em parceria com Level1Techs, combinando o poder do TrueNAS SCALE com interface simplificada.',
    advantages: [
      { tag: 'Poder do TrueNAS com UX simples', explanation: 'Base estável OpenZFS com painel visual moderno eliminando termos técnicos complexos.' },
      { tag: 'Foco na comunidade', explanation: 'Projetado com feedback de criadores de conteúdo e homelabbers para uso sem dor de cabeça.' },
      { tag: 'Apps com 1 clique', explanation: 'Catálogo selecionado dos aplicativos mais populares de homelab prontos para rodar.' }
    ],
    examples: 'Storage doméstico sem complicação, Criadores de conteúdo, Backup familiar',
    detailedExamples: [
      { title: 'NAS Doméstico sem Complicação', description: 'Tenha segurança de dados ZFS corporativa sem precisar ser especialista em sistemas de arquivos.' },
      { title: 'Storage de Criadores', description: 'Centralize gravações de vídeo e fotos com compartilhamento de alta velocidade.' }
    ],
    hardwareMin: '8 GB RAM / 2 núcleos / 32 GB Disco',
    hardwareRec: '16–32 GB RAM / 4 núcleos / SSD Boot + Discos ZFS',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes em NAS e Criadores de Conteúdo',
    subcategories: ['NAS', 'ZFS', 'Moderno'],
    repoUrl: 'https://hexos.com/',
    downloadUrl: 'https://hexos.com/',
    implementationGuide: 'Instalação via pendrive com assistente guiado no portal HexOS.',
    applicabilityMetrics: { enterpriseReady: 75, researchFocus: 25, personalUse: 100, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Verificar status do pool', command: 'zpool status', description: 'Checa a integridade dos discos ZFS gerenciados pelo HexOS.' },
      { title: 'Informações de rede', command: 'ip a', description: 'Exibe IPs e interfaces ativas.' }
    ],
    installationSteps: [
      { title: 'Criar conta HexOS', description: 'Cadastre-se em hexos.com e baixe o instalador.' },
      { title: 'Gravar e dar boot', description: 'Grave a imagem no pen drive e inicie o servidor.' },
      { title: 'Vincular e gerenciar', description: 'Conclua a vinculação pela interface web limpa.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'HEX',
    accentHex: '#06b6d4',
    imageCaption: 'Sistema NAS moderno desenvolvido com Level1Techs sobre base TrueNAS simplificada.',
    videos: makeHostVideos('HexOS', 'HexOS NAS TrueNAS simple install review'),
  },
  {
    id: 'rockstor',
    position: 24,
    name: 'Rockstor (Btrfs NAS)',
    focus: 'Appliance NAS open-source baseado em openSUSE Leap com Btrfs nativo, pools dinâmicos, snapshots e plugins Docker (Rock-ons).',
    advantages: [
      { tag: 'Foco total no Btrfs', explanation: 'Gestão visual avançada de subvolumes, compressão zstd/lzo, quotas e scrubs.' },
      { tag: 'Rock-ons (Apps Docker)', explanation: 'Instalação simples de serviços em containers pré-configurados pela comunidade.' },
      { tag: 'Base openSUSE sólida', explanation: 'Estabilidade corporativa do kernel e ecossistema openSUSE Leap.' }
    ],
    examples: 'NAS Btrfs customizado, Home server de mídia, Storage flexível para homelab',
    detailedExamples: [
      { title: 'Storage Btrfs com Compressão', description: 'Economize espaço em disco ativando compressão transparente zstd nos compartilhamentos.' },
      { title: 'Servidor de Mídia com Rock-ons', description: 'Execute Jellyfin e Syncthing integrados com snapshots programados de subvolumes.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD Boot + Discos de dados',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Btrfs e Homelabbers',
    subcategories: ['NAS', 'HomeServer', 'OpenSource'],
    repoUrl: 'https://github.com/rockstor/rockstor-core',
    downloadUrl: 'https://rockstor.com/dls.html',
    implementationGuide: 'Instalação via ISO oficial baseada em openSUSE com particionamento automático Btrfs.',
    applicabilityMetrics: { enterpriseReady: 65, researchFocus: 30, personalUse: 95, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status dos subvolumes', command: 'btrfs subvolume list /mnt2', description: 'Lista subvolumes criados pelo Rockstor.' },
      { title: 'Verificar status do Rockstor', command: 'systemctl status rockstor', description: 'Confere se o serviço web do Rockstor está ativo.' },
      { title: 'Status dos Rock-ons', command: 'docker ps', description: 'Lista containers Docker gerenciados pelo sistema de plugins.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO oficial', description: 'Acesse rockstor.com/dls.html e baixe a imagem mais recente.' },
      { title: 'Instalar no hardware', description: 'Siga o instalador YaST configurando rede e particionamento.' },
      { title: 'Criar pools e Rock-ons', description: 'Acesse a interface web HTTPS para montar pools Btrfs e instalar apps.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'RCK',
    accentHex: '#10b981',
    imageCaption: 'Appliance NAS open-source focado em Btrfs nativo, pools dinâmicos e Rock-ons.',
    videos: makeHostVideos('Rockstor', 'Rockstor Btrfs NAS install review'),
  },
  {
    id: 'xigmanas',
    position: 25,
    name: 'XigmaNAS (FreeBSD / ZFS)',
    focus: 'Appliance de armazenamento e compartilhamento open-source clássico baseado em FreeBSD com OpenZFS completo e baixíssimo consumo.',
    advantages: [
      { tag: 'Herança FreeNAS clássica', explanation: 'Continuação direta do FreeNAS 0.7 original, leve e estável há mais de 15 anos.' },
      { tag: 'OpenZFS nativo', explanation: 'Suporte completo a ZFS RAIDZ, espelhos, scrubs, snapshots e criptografia de disco.' },
      { tag: 'Baixo consumo de recursos', explanation: 'Roda confortavelmente em hardware modesto com boot direto de pendrive/LiveUSB.' }
    ],
    examples: 'Storage corporativo de baixo custo, File server SMB/NFS/iSCSI, Servidor de backup ZFS',
    detailedExamples: [
      { title: 'File Server Unix Puro', description: 'Hospede grandes volumes de arquivos com a robustez e estabilidade de rede do FreeBSD.' },
      { title: 'Storage Alvo de Backup iSCSI', description: 'Forneça LUNs iSCSI rápidas para backups de servidores virtualizados.' }
    ],
    hardwareMin: '2 GB RAM / 1 núcleo / 4 GB Boot USB',
    hardwareRec: '8–32 GB ECC RAM / Processador multi-core / Discos ZFS',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins Unix, Empresas e Homelabbers Tradicionais',
    subcategories: ['NAS', 'ZFS', 'Unix'],
    repoUrl: 'https://github.com/xigmanas',
    downloadUrl: 'https://www.xigmanas.com/wiki/doku.php?id=downloading_xigmanas',
    implementationGuide: 'Instalação "Embedded" recomendada em pen drive USB ou SSD SATA dedicado.',
    applicabilityMetrics: { enterpriseReady: 85, researchFocus: 35, personalUse: 90, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Ultra-baixa', efficiency: 'Máxima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status dos pools ZFS', command: 'zpool status', description: 'Verifica saúde dos pools OpenZFS no FreeBSD.' },
      { title: 'Informações de rede', command: 'ifconfig', description: 'Lista interfaces e endereços IP configurados.' },
      { title: 'Verificar Jails', command: 'jls', description: 'Exibe containers Jails ativos no XigmaNAS.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem LiveUSB', description: 'Acesse xigmanas.com e baixe a release mais recente.' },
      { title: 'Instalar em modo Embedded', description: 'Inicie pelo instalador e grave no pendrive de boot.' },
      { title: 'Configurar pools via WebGUI', description: 'Acesse pelo navegador e configure pools ZFS e compartilhamentos.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'XGM',
    accentHex: '#dc2626',
    imageCaption: 'Appliance de storage leve baseado em FreeBSD com OpenZFS e estabilidade comprovada.',
    videos: makeHostVideos('XigmaNAS', 'XigmaNAS FreeBSD ZFS install tutorial'),
  },
  {
    id: 'freedombox',
    position: 26,
    name: 'FreedomBox (Debian)',
    focus: 'Sistema de servidor pessoal plug-and-play da Fundação FreedomBox focado em privacidade, desintermediação e serviços autônomos.',
    advantages: [
      { tag: 'Debian Pure Blend', explanation: 'Integrado diretamente ao ecossistema Debian oficial com atualizações estáveis.' },
      { tag: 'Apps de privacidade', explanation: 'Servidor Matrix (chat), Nextcloud, Tor, WireGuard, I2P e sincronização de arquivos.' },
      { tag: 'Assistente simples', explanation: 'Gerenciamento amigável de domínio dinâmico, certificados Let’s Encrypt e firewall.' }
    ],
    examples: 'Servidor pessoal de privacidade, Comunicação cifrada (Matrix), Nó Tor/VPN',
    detailedExamples: [
      { title: 'Servidor Familiar de Privacidade', description: 'Hospede bate-papo cifrado Matrix e sincronização de fotos sem depender de Big Techs.' },
      { title: 'Gateway de Anonimato Doméstico', description: 'Rode nó de roteamento seguro com Tor e WireGuard para toda a residência.' }
    ],
    hardwareMin: '1 GB RAM / Placa ARM ou x86 / 16 GB Disco',
    hardwareRec: '2–4 GB RAM / Raspberry Pi 4 ou PC x86 / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Ativistas de Privacidade, Famílias e Iniciantes',
    subcategories: ['HomeServer', 'Segurança', 'OpenSource'],
    repoUrl: 'https://salsa.debian.org/freedombox-team/freedombox',
    downloadUrl: 'https://freedombox.org/download/',
    implementationGuide: 'Disponível como imagens prontas para dezenas de placas SBC ou pacote oficial no Debian.',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 35, personalUse: 100, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Status dos serviços', command: 'sudo systemctl status freedombox', description: 'Verifica saúde do painel FreedomBox.' },
      { title: 'Diagnóstico de rede', command: 'sudo freedombox-diagnostics', description: 'Executa bateria de testes de conectividade.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem FreedomBox', description: 'Acesse freedombox.org/download/ e escolha sua plataforma.' },
      { title: 'Gravar no cartão SD ou disco', description: 'Use balenaEtcher para gravar e inicialize o dispositivo.' },
      { title: 'Setup inicial', description: 'Acesse http://freedombox.local para criar a conta de administrador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'FDB',
    accentHex: '#14b8a6',
    imageCaption: 'Sistema de servidor pessoal da Fundação FreedomBox focado em privacidade.',
    videos: makeHostVideos('FreedomBox', 'FreedomBox Debian privacy home server setup'),
  },
  {
    id: 'easynas',
    position: 27,
    name: 'EasyNAS',
    focus: 'Sistema operacional NAS de código aberto focado em simplicidade extrema baseado em openSUSE e sistema de arquivos Btrfs.',
    advantages: [
      { tag: 'Simplicidade radical', explanation: 'Sem excesso de recursos: voltado estritamente a compartilhamento de arquivos rápido.' },
      { tag: 'Proteção Btrfs', explanation: 'Snapshots fáceis, compressão e suporte a RAID 0, 1, 5, 6 e 10.' },
      { tag: 'Consumo mínimo', explanation: 'Ideal para hardware antigo ou computadores que serão dedicados apenas como storage.' }
    ],
    examples: 'NAS básico de arquivos, Storage secundário de backups, PC antigo reutilizado',
    detailedExamples: [
      { title: 'Servidor Simples de Arquivos', description: 'Compartilhe pastas com permissões simples em redes Windows, Linux e Mac.' },
      { title: 'NAS Secundário de Replicação', description: 'Mantenha cópias frias de arquivos com snapshots reversíveis em Btrfs.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '2–4 GB RAM / 2 núcleos / SSD Boot + Discos de dados',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Usuários que buscam simplicidade',
    subcategories: ['NAS', 'HomeServer', 'Leve'],
    repoUrl: 'https://github.com/easysysio/EasyNAS',
    downloadUrl: 'https://easynas.org/download/',
    implementationGuide: 'Instalação via ISO dedicada com instalador gráfico simples.',
    applicabilityMetrics: { enterpriseReady: 35, researchFocus: 15, personalUse: 95, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status dos discos Btrfs', command: 'btrfs filesystem show', description: 'Exibe pools e discos configurados no EasyNAS.' },
      { title: 'Status dos serviços Samba', command: 'systemctl status smb', description: 'Verifica saúde do compartilhamento de arquivos.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem ISO', description: 'Acesse easynas.org/download/ e obtenha a release.' },
      { title: 'Gravar no pendrive', description: 'Grave a ISO com Rufus e dê boot no computador.' },
      { title: 'Configurar compartilhamentos', description: 'Acesse o IP do EasyNAS e adicione seus discos.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ENA',
    accentHex: '#0ea5e9',
    imageCaption: 'Sistema NAS simples baseado em openSUSE e sistema de arquivos Btrfs.',
    videos: makeHostVideos('EasyNAS', 'EasyNAS btrfs storage install review'),
  },
  {
    id: 'nethserver',
    position: 28,
    name: 'NethServer 8',
    focus: 'Plataforma tudo-em-um para pequenas e médias empresas baseada em containers (Rocky/AlmaLinux) com Nextcloud, Mail, AD e VPN.',
    advantages: [
      { tag: 'Arquitetura modular em containers', explanation: 'Cada aplicação roda isolada em container Podman gerenciada pelo Cockpit.' },
      { tag: 'Multi-nó por padrão', explanation: 'Permite gerenciar múltiplos nós e servidores a partir de um painel central.' },
      { tag: 'Servidor completo de PME', explanation: 'Active Directory/Samba, e-mail com antivírus/antispam, proxy e VPN.' }
    ],
    examples: 'Infraestrutura corporativa de PME, Servidor de e-mail e arquivos, Controlador de domínio',
    detailedExamples: [
      { title: 'Controlador de Domínio e Arquivos', description: 'Autentique estações Windows com Samba Active Directory e compartilhe pastas com quotas.' },
      { title: 'Servidor Central de E-mail Corporativo', description: 'Hospede caixas postais com Webmail Roundcube, antispam Rspamd e antivírus ClamAV.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 30 GB Disco',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD Enterprise',
    difficulty: 'Médio',
    targetAudience: 'Sysadmins, Consultorias de TI e SMBs',
    subcategories: ['Enterprise', 'Containers', 'Estável'],
    repoUrl: 'https://github.com/NethServer',
    downloadUrl: 'https://www.nethserver.org/download/',
    implementationGuide: 'Instalação via script shell oficial sobre AlmaLinux 9, Rocky Linux 9 ou Debian 12.',
    applicabilityMetrics: { enterpriseReady: 92, researchFocus: 35, personalUse: 80, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar NethServer 8', command: 'curl https://get.nethserver.org | sudo bash', description: 'Script oficial de instalação do core do NS8.' },
      { title: 'Listar módulos ativos', command: 'api-cli run get-installed-modules', description: 'Lista módulos e containers ativos no nó.' },
      { title: 'Status do cluster', command: 'api-cli run cluster-status', description: 'Exibe saúde do cluster e dos nós conectados.' }
    ],
    installationSteps: [
      { title: 'Instalar SO base', description: 'Inicie uma máquina com Rocky Linux 9 ou AlmaLinux 9.' },
      { title: 'Executar instalador', description: 'Execute o comando curl oficial como usuário root.' },
      { title: 'Acessar Cockpit', description: 'Acesse https://<ip>:9090 para configurar o cluster e adicionar módulos.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'NTH',
    accentHex: '#0284c7',
    imageCaption: 'Plataforma empresarial tudo-em-um baseada em containers Podman e Cockpit.',
    videos: makeHostVideos('NethServer', 'NethServer 8 install tutorial containerized'),
  },
  {
    id: 'univention-ucs',
    position: 29,
    name: 'Univention Corporate Server (UCS)',
    focus: 'Plataforma corporativa de gerenciamento centralizado de identidades (Samba 4 AD), OpenLDAP e App Center empresarial.',
    advantages: [
      { tag: 'Gestão de identidades poderosa', explanation: 'Substituto open-source completo para Microsoft Active Directory e controladores de domínio.' },
      { tag: 'Univention App Center', explanation: 'Instalação com 1 clique de Nextcloud, OX App Suite, Kopano, GitLab e Rocket.Chat.' },
      { tag: 'Pronto para ambientes híbridos', explanation: 'Sincronização nativa com Microsoft 365, Google Workspace e Azure AD.' }
    ],
    examples: 'Gestão de identidade corporativa, Controlador de domínio Active Directory, Escolas e empresas',
    detailedExamples: [
      { title: 'Controlador de Domínio Central', description: 'Gerencie milhares de usuários, permissões e políticas de grupo em rede mista Windows/Linux.' },
      { title: 'Portal Corporativo Unificado', description: 'Ofereça aos colaboradores um portal web único de acesso a aplicativos com SSO SAML.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 50 GB Disco',
    hardwareRec: '8–16 GB RAM / 4+ núcleos / SSD RAID Enterprise',
    difficulty: 'Médio-Difícil',
    targetAudience: 'Administradores Corporativos, Escolas e Grandes Empresas',
    subcategories: ['Enterprise', 'Segurança', 'Estável'],
    repoUrl: 'https://github.com/univention',
    downloadUrl: 'https://www.univention.com/downloads/ucs-download/',
    implementationGuide: 'Instalação via ISO oficial baseada em Debian Enterprise ou appliance virtual pronto.',
    applicabilityMetrics: { enterpriseReady: 98, researchFocus: 45, personalUse: 50, edgeComputing: 40 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Verificar status do domínio', command: 'univention-check-join-status', description: 'Confere integridade de adesão ao domínio AD/LDAP.' },
      { title: 'Buscar apps no catálogo', command: 'univention-app search nextcloud', description: 'Consulta aplicativos no Univention App Center.' },
      { title: 'Atualizar sistema UCS', command: 'univention-upgrade', description: 'Executa atualização de pacotes e erratas de segurança.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem UCS', description: 'Acesse univention.com e baixe a ISO ou appliance OVA para Proxmox/VMware.' },
      { title: 'Configurar domínio e rede', description: 'Defina se o servidor será controlador de domínio mestre ou secundário.' },
      { title: 'Acessar portal web UMC', description: 'Abra a interface web administrativa para gerenciar usuários e instalar apps.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'UCS',
    accentHex: '#06b6d4',
    imageCaption: 'Plataforma empresarial de gestão centralizada de identidades e App Center.',
    videos: makeHostVideos('Univention UCS', 'Univention Corporate Server UCS setup active directory'),
  },
  {
    id: 'turnkey-linux',
    position: 30,
    name: 'TurnKey Linux',
    focus: 'Biblioteca com mais de 100 appliances virtuais e containers Debian pré-configurados prontos para uso imediato em Proxmox e bare-metal.',
    advantages: [
      { tag: 'Mais de 100 soluções prontas', explanation: 'WordPress, Nextcloud, LAMP, GitLab, Odoo, Django, MediaWiki e dezenas de outros.' },
      { tag: 'TKLBAM (Backup automatizado)', explanation: 'Backup inteligente e criptografado com deduplicação para nuvem Amazon S3 integrada.' },
      { tag: 'Confconsole integrado', explanation: 'Menu TUI na inicialização para ajustar IP, certificados SSL e portas sem esforço.' }
    ],
    examples: 'Deploy instantâneo de serviços em Proxmox/LXC, Servidores de teste e produção',
    detailedExamples: [
      { title: 'Deploy Instantâneo no Proxmox', description: 'Baixe o template TurnKey diretamente pelo storage do Proxmox e suba um servidor em 30 segundos.' },
      { title: 'Appliance Dedicado com Backup em S3', description: 'Rode WordPress ou GitLab isolado com snapshots incrementais diários pelo TKLBAM.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 5 GB Disco',
    hardwareRec: '2–4 GB RAM / 2 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Admins Proxmox, Iniciantes e SMBs',
    subcategories: ['HomeServer', 'Estável', 'OpenSource'],
    repoUrl: 'https://github.com/turnkeylinux',
    downloadUrl: 'https://www.turnkeylinux.org/',
    implementationGuide: 'Escolha o appliance específico (LXC, ISO, OVA) em turnkeylinux.org ou direto no storage Proxmox.',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 30, personalUse: 95, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Painel de config TUI', command: 'confconsole', description: 'Utilitário interativo para rede, certificados e status.' },
      { title: 'Executar backup TKLBAM', command: 'tklbam-backup', description: 'Dispara rotina de backup criptografado do appliance.' },
      { title: 'Verificar status dos serviços', command: 'systemctl status', description: 'Lista todos os serviços em execução no appliance.' }
    ],
    installationSteps: [
      { title: 'Escolher appliance', description: 'Acesse turnkeylinux.org/ ou a lista de templates de containers do Proxmox.' },
      { title: 'Iniciar container ou VM', description: 'Inicie a instância com parâmetros básicos de memória e rede.' },
      { title: 'Concluir inithooks', description: 'Defina senhas de banco de dados, domínio e e-mail no primeiro boot.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TKL',
    accentHex: '#f59e0b',
    imageCaption: 'Biblioteca de mais de 100 appliances Debian/LXC prontos para deploy imediato.',
    videos: makeHostVideos('TurnKey Linux', 'TurnKey Linux Proxmox LXC appliance'),
  }
];

export const APP_HOST_META: Record<string, AppHostMeta> = {
  'zimaos-host': {
    category: 'homeserver',
    hostEngine: 'Docker nativo com orquestração visual e suporte a KVM',
    storageArchitecture: 'RAID 0/1/5/JBOD, sistema de arquivos Btrfs/ext4 e gestão unificada de pools de disco',
    appCatalog: 'Zima App Store com mais de 100 apps em 1 clique (Jellyfin, Immich, Nextcloud, Ollama)',
    accessAndSecurity: 'Compartilhamento SMB/NFS local, suporte a Tailscale e acesso web HTTPS seguro',
    backupAndRestore: 'Backups programados para discos externos e replicação ponto a ponto entre Zimas',
  },
  umbrelos: {
    category: 'homeserver',
    hostEngine: 'Docker Compose gerenciado com isolamento de rede por aplicativo',
    storageArchitecture: 'Ext4 / Btrfs com suporte a montagem dinâmica de drives externos SSD/NVMe',
    appCatalog: 'Umbrel App Store oficial (Immich, Bitcoin Core, Lightning, Vaultwarden, Plex, Home Assistant)',
    accessAndSecurity: 'Tor Onion routing nativo, Tailscale VPN integrado e autenticação de dois fatores',
    backupAndRestore: 'Backup de credenciais e canais Lightning criptografados na nuvem Umbrel Cloud',
  },
  'casaos-host': {
    category: 'homeserver',
    hostEngine: 'Docker engine leve com orquestrador de containers web',
    storageArchitecture: 'Gestão simples de drives SATA/USB em ext4/NTFS/exFAT com pooling MergerFS',
    appCatalog: 'CasaOS App Store com mais de 80 apps populares para homelab e multimídia',
    accessAndSecurity: 'Acesso local via porta 80/443, autenticação de sessão e integração com Tailscale',
    backupAndRestore: 'Exportação manual de pastas de configuração de containers (appdata)',
  },
  'unraid-os': {
    category: 'nas',
    hostEngine: 'Docker nativo + Hipervisor KVM com GPU/PCIe passthrough completo',
    storageArchitecture: 'Array de discos com 1 a 2 unidades de paridade (tamanhos mistos) + Cache Pools NVMe ZFS/Btrfs',
    appCatalog: 'Community Applications (CA Store) com mais de 2.500 templates Docker mantidos pela comunidade',
    accessAndSecurity: 'Autenticação Unraid Connect, WireGuard nativo e controle granular de permissões SMB/NFS',
    backupAndRestore: 'Snapshots ZFS nos pools de cache, plugin Appdata Backup e paridade contínua no array',
  },
  'truenas-scale-os': {
    category: 'nas',
    hostEngine: 'OpenZFS + Docker/Incus integrado e Hipervisor KVM nativo',
    storageArchitecture: 'OpenZFS de ponta a ponta: espelhamentos, RAIDZ1/Z2/Z3, vdevs especiais e scrubs',
    appCatalog: 'Catálogo TrueNAS SCALE Apps oficial e repositório comunitário TrueCharts / iXsystems',
    accessAndSecurity: 'Controle de acesso ACL corporativo, integração com Active Directory/LDAP e HTTPS obrigatório',
    backupAndRestore: 'Snapshots atômicos ilimitados, replicação remota ZFS e suporte a Cloud Sync (S3/Backblaze)',
  },
  openmediavault: {
    category: 'nas',
    hostEngine: 'Debian Linux + Docker Compose via plugin oficial omv-extras',
    storageArchitecture: 'Flexibilidade total: MergerFS (pooling de discos), SnapRAID (paridade), Btrfs, ext4 e OpenZFS',
    appCatalog: 'omv-extras Compose UI com dezenas de exemplos prontos e templates Portainer',
    accessAndSecurity: 'Firewall UFW, fail2ban, SSL Let\'s Encrypt via Nginx Proxy Manager e certificados locais',
    backupAndRestore: 'Plugin OMV Backup (Clonezilla, rsync, restic) e snapshots SnapRAID periódicos',
  },
  'yunohost-host': {
    category: 'homeserver',
    hostEngine: 'Debian Linux com empacotamento nativo de serviços e Nginx reverse proxy',
    storageArchitecture: 'Sistema de arquivos raiz Debian (ext4) com montagens opcionais para multimídia e backups',
    appCatalog: 'Repositório comunitário YunoHost com centenas de aplicações web pré-configuradas',
    accessAndSecurity: 'Portal SSO integrado (LDAP), certificados Let\'s Encrypt automáticos e servidor de e-mail completo',
    backupAndRestore: 'Sistema nativo de backup e restauração em 1 clique de apps, bancos de dados e configurações',
  },
  'dockge-host': {
    category: 'apphost',
    hostEngine: 'Docker Compose nativo com editor interativo YAML e acompanhamento de logs em tempo real',
    storageArchitecture: 'Organização baseada em diretórios `/opt/stacks` no sistema de arquivos do host',
    appCatalog: 'Compatível com qualquer arquivo `compose.yaml` padrão do ecossistema Docker',
    accessAndSecurity: 'Autenticação web simples com proteção de sessão e compatibilidade com proxies reversos',
    backupAndRestore: 'Backup facilitado de toda a infraestrutura através de cópia ou sincronização da pasta de stacks',
  },
  'easypanel-host': {
    category: 'apphost',
    hostEngine: 'Docker + Traefik com automação de containers e suporte a multi-linguagens',
    storageArchitecture: 'Volumes gerenciados pelo Docker e mapeamentos de diretório no host',
    appCatalog: 'Mais de 100 templates de 1 clique (WordPress, n8n, Ghost, bancos de dados SQL/NoSQL)',
    accessAndSecurity: 'Certificados SSL automáticos via Let\'s Encrypt, isolamento de projetos e firewall',
    backupAndRestore: 'Backups automáticos agendados de bancos de dados para provedores S3 remotos',
  },
  'sandstorm-host': {
    category: 'apphost',
    hostEngine: 'Kernel Linux com namespaces, seccomp e sandboxing de granularidade fina (Grains)',
    storageArchitecture: 'Estrutura de dados por documento/grão com snapshots e exportação independente',
    appCatalog: 'Sandstorm App Market com apps open-source (Etherpad, Wekan, Davros, Rocket.Chat)',
    accessAndSecurity: 'Segurança baseada em capacidades sem senhas compartilhadas; controle de acesso granular',
    backupAndRestore: 'Download e restauração de grãos individuais em formato ZIP padrão com histórico completo',
  },
  'runtipi-host': {
    category: 'homeserver',
    hostEngine: 'Docker Compose orquestrado por painel web responsivo',
    storageArchitecture: 'Diretórios `/runtipi/app-data` mapeados diretamente no disco do host',
    appCatalog: 'App Store nativa com mais de 150 aplicativos de homelab organizados por categorias',
    accessAndSecurity: 'Reverse proxy Traefik embutido com certificados SSL automáticos e suporte a VPN',
    backupAndRestore: 'Backup de dados de aplicativos e configs exportáveis com um clique',
  },
  'cosmos-host': {
    category: 'homeserver',
    hostEngine: 'Docker gerenciado com foco em segurança de borda e proxy reverso inteligente',
    storageArchitecture: 'Mapeamento de volumes Docker e isolamento de contêineres por rede virtual',
    appCatalog: 'Cosmos Market com instalador de 1 clique e verificação de segurança',
    accessAndSecurity: 'Constellation VPN integrada, autenticação de dois fatores, proteção anti-bot e anti-DDoS',
    backupAndRestore: 'Backups periódicos de configurações e volumes de aplicativos com restauração guiada',
  },
  startos: {
    category: 'homeserver',
    hostEngine: 'Sistema operacional soberano baseado em Alpine/Debian com sandboxing de serviços',
    storageArchitecture: 'ZFS nativo com espelhamento de disco e criptografia de volume',
    appCatalog: 'Start9 Registry com nós Bitcoin, Lightning, Nostr, Vaultwarden e Nextcloud auditados',
    accessAndSecurity: 'Rede Tor Onion e WireGuard por padrão, eliminando necessidade de IP público ou portas abertas',
    backupAndRestore: 'Backups criptografados agendados para compartilhamentos de rede LAN ou drives externos',
  },
  'home-assistant-os': {
    category: 'specialized',
    hostEngine: 'Appliance Linux minimalista com Supervisor de containers Docker e isolamento de Add-ons',
    storageArchitecture: 'Partições A/B com atualizações atômicas e suporte a montagem de rede para gravações de câmeras',
    appCatalog: 'Home Assistant Add-on Store oficial e repositórios comunitários (HACS, Zigbee2MQTT, Frigate)',
    accessAndSecurity: 'Acesso remoto seguro via Home Assistant Cloud (Nabu Casa), WireGuard ou Cloudflare Tunnels',
    backupAndRestore: 'Snapshots completos e parciais integrados com download manual ou upload para Google Drive / Samba',
  },
  'synology-dsm-host': {
    category: 'nas',
    hostEngine: 'Container Manager (Docker/Compose) + Virtual Machine Manager (KVM) em Linux customizado',
    storageArchitecture: 'Synology Hybrid RAID (SHR/SHR-2), Btrfs com autocorreção de dados e snapshots integrados',
    appCatalog: 'Synology Package Center oficial e suporte a qualquer imagem Docker/Compose via Container Manager',
    accessAndSecurity: 'QuickConnect, 2FA, Security Advisor, firewall de rede e certificados Let\'s Encrypt',
    backupAndRestore: 'Synology Hyper Backup (nuvem, NAS remoto, USB), Active Backup for Business e Btrfs Snapshots',
  },
  'qnap-qts-host': {
    category: 'nas',
    hostEngine: 'Container Station (Docker, LXC) + Virtualization Station (KVM) em QTS / QuTS hero',
    storageArchitecture: 'ZFS com desduplicação e compressão inline (QuTS hero) ou ext4 com Qtier e RAID avançado',
    appCatalog: 'QNAP App Center + Container Station com templates DockerHub e Docker Compose',
    accessAndSecurity: 'myQNAPcloud, QuFirewall, verificação em 2 etapas e permissões granulares de pastas',
    backupAndRestore: 'Hybrid Backup Sync (HBS 3), Snapshots periódicos em nível de bloco e Qsync',
  },
  'asustor-adm-host': {
    category: 'nas',
    hostEngine: 'ASUSTOR Data Master com Portainer, Docker CE e KVM',
    storageArchitecture: 'Btrfs / ext4 com RAID 0/1/5/6/10 e expansão de capacidade online sem interrupção',
    appCatalog: 'App Central com mais de 300 apps verificados incluindo Plex, Nextcloud, Docker e qBittorrent',
    accessAndSecurity: 'EZ-Connect, Cloud Backup Center, defesa contra ransomware e HTTPS automático',
    backupAndRestore: 'Snapshot Center com até 256 snapshots Btrfs agendados e replicação remota ASUSTOR',
  },
  'terramaster-tos-host': {
    category: 'nas',
    hostEngine: 'TOS 6 (Linux Kernel 6.x) com Docker Manager e suporte a virtualização',
    storageArchitecture: 'TRAID (TerraMaster RAID flexível), Btrfs com snapshots de sistema de arquivos e ext4',
    appCatalog: 'TOS Application Center + Docker Manager com suporte a Compose e repositório comunitário',
    accessAndSecurity: 'TNAS.online, PAM avançado, isolamento OTP e controle de portas por serviço',
    backupAndRestore: 'Duple Backup, Centralized Backup para estações de trabalho e snapshots Btrfs de pastas',
  },
  'nextcloud-aio': {
    category: 'specialized',
    hostEngine: 'Mastercontainer Docker com orquestração automática dos containers satélites',
    storageArchitecture: 'Volumes de dados persistentes no host com suporte a montagem de pools ZFS ou discos locais',
    appCatalog: 'Suíte completa Nextcloud Hub com Collabora Online, Talk, Imaginary, ClamAV e Fulltextsearch',
    accessAndSecurity: 'Proxy reverso Caddy embutido com certificados Let\'s Encrypt automáticos e verificação de domínio',
    backupAndRestore: 'BorgBackup integrado gerenciado diretamente pela interface gráfica master',
  },
  cloudron: {
    category: 'apphost',
    hostEngine: 'Ubuntu Server com runtime containerizado Docker e orquestrador próprio com isolamento total',
    storageArchitecture: 'Gerenciamento de volumes por aplicativo com suporte a múltiplos discos e NFS externo',
    appCatalog: 'Cloudron App Store com mais de 150 aplicações empacotadas oficialmente com suporte a atualizações automáticas',
    accessAndSecurity: 'Gestão de DNS automatizada com Let\'s Encrypt, email server completo integrado e gestão centralizada de usuários',
    backupAndRestore: 'Backups diários automatizados e criptografados de todos os apps para provedores de nuvem (S3, Wasabi, Google Cloud)',
  },
  'cozy-cloud-host': {
    category: 'homeserver',
    hostEngine: 'Stack Cozy Stack modular em Go/Node.js com micro-aplicativos',
    storageArchitecture: 'CouchDB para metadados e sistema de arquivos criptografado para dados binários',
    appCatalog: 'Cozy App Store com Cozy Drive, Cozy Pass (senhas), Cozy Banks e agregadores de faturas',
    accessAndSecurity: 'Criptografia em trânsito e repouso, autenticação por token e conformidade com privacidade europeia',
    backupAndRestore: 'Sincronização contínua multi-dispositivo e exportação completa de dados do usuário',
  },
  'arc-loader-nas': {
    category: 'specialized',
    hostEngine: 'Bootloader automatizado RR/Arc para execução do Synology DSM em qualquer PC/servidor x86',
    storageArchitecture: 'Herda o SHR e Btrfs do DSM com suporte a placas HBA, controladoras SATA e NVMe',
    appCatalog: 'Acesso integral ao Package Center do DSM e ao Container Manager Docker',
    accessAndSecurity: 'Menu de patch de drivers em tempo de boot, Secure Boot compatível e interfaces Gigabit/10G',
    backupAndRestore: 'Compatibilidade completa com Synology Hyper Backup e restauração de pools',
  },
  hexos: {
    category: 'nas',
    hostEngine: 'TrueNAS SCALE por baixo com camada de interface moderna simplificada desenvolvida com L1Techs',
    storageArchitecture: 'OpenZFS corporativo gerenciado automaticamente com pools pré-configurados',
    appCatalog: 'Catálogo HexOS focado nos 30 aplicativos mais essenciais de homelab e armazenamento',
    accessAndSecurity: 'Gerenciamento baseado na nuvem local com autenticação segura e alertas proativos',
    backupAndRestore: 'Rotinas de snapshots ZFS automáticas e replicação guiada para nuvem',
  },
  rockstor: {
    category: 'nas',
    hostEngine: 'openSUSE Leap com Btrfs nativo e containers Docker via Rock-ons',
    storageArchitecture: 'Btrfs avançado com gestão de pools, subvolumes, compressão e quotas em tempo real',
    appCatalog: 'Catálogo de Rock-ons (plugins Docker) para multimídia, nuvem e utilitários',
    accessAndSecurity: 'Compartilhamentos SMB, NFS e AFP com gerenciamento de usuários locais e suporte a SSL',
    backupAndRestore: 'Snapshots Btrfs programados e replicação de subvolumes para outros hosts Rockstor',
  },
  xigmanas: {
    category: 'nas',
    hostEngine: 'FreeBSD com OpenZFS, Jails e hipervisor nativo bhyve',
    storageArchitecture: 'OpenZFS avançado (RAIDZ, Espelhos, L2ARC, ZIL) e suporte a UFS e software RAID',
    appCatalog: 'Serviços nativos (SMB, NFS, FTP, iSCSI, DLNA) e extensões via FreeBSD Jails',
    accessAndSecurity: 'Firewall PF integrado, autenticação PAM e criptografia GELI de discos',
    backupAndRestore: 'Snapshots ZFS periódicos, rsync agendado e exportação de configurações XML',
  },
  freedombox: {
    category: 'homeserver',
    hostEngine: 'Debian Pure Blend com serviços do sistema empacotados e Cockpit',
    storageArchitecture: 'Sistema de arquivos raiz Debian em ext4/Btrfs com gerenciamento de unidades externas',
    appCatalog: 'Catálogo FreedomBox focado em privacidade (Matrix, Nextcloud, Tor, WireGuard, I2P)',
    accessAndSecurity: 'Tor Hidden Services automáticos, DNS dinâmico e certificados Let\'s Encrypt',
    backupAndRestore: 'Backups automáticos encriptados para compartilhamentos de rede via Duplicity',
  },
  easynas: {
    category: 'nas',
    hostEngine: 'OpenSUSE com Btrfs e interface web rápida de gestão de arquivos',
    storageArchitecture: 'Btrfs com suporte a RAID 0, 1, 5, 6, 10 e subvolumes dinâmicos',
    appCatalog: 'Foco em compartilhamento de arquivos puro (SMB, NFS, AFP, FTP, TFTP)',
    accessAndSecurity: 'Gestão de permissões de usuário e grupos locais com SSL para o painel web',
    backupAndRestore: 'Snapshots Btrfs nativos com reversão instantânea de arquivos',
  },
  nethserver: {
    category: 'apphost',
    hostEngine: 'Rocky Linux / AlmaLinux com arquitetura modular baseada em containers Podman e Cockpit',
    storageArchitecture: 'LVM, XFS, ext4 e gerenciamento de volumes para armazenamento de instâncias',
    appCatalog: 'Software Center do NethServer 8 com Nextcloud, Mail Server, Samba AD e Mattermost',
    accessAndSecurity: 'Controlador de domínio Active Directory integrado, proxy reverso Traefik e Let\'s Encrypt',
    backupAndRestore: 'Restic integrado para backups automáticos incrementais criptografados',
  },
  'univention-ucs': {
    category: 'apphost',
    hostEngine: 'Debian Enterprise com motor de gerenciamento de identidades LDAP e Docker',
    storageArchitecture: 'LVM com ext4/XFS para ambientes empresariais escaláveis',
    appCatalog: 'Univention App Center com soluções corporativas (Nextcloud, OX App Suite, Kopano, ownCloud)',
    accessAndSecurity: 'Gestão centralizada de identidades (Samba 4 AD, OpenLDAP, Kerberos) e SSO SAML/OpenID',
    backupAndRestore: 'Backup de diretório LDAP e volumes de dados com suporte a agentes empresariais',
  },
  'turnkey-linux': {
    category: 'apphost',
    hostEngine: 'Debian minimalista disponível como appliances prontos em formato ISO, LXC e VM',
    storageArchitecture: 'Sistemas de arquivos padrão ext4/ZFS dependendo da plataforma host subjacente',
    appCatalog: 'Mais de 100 appliances dedicados pré-configurados (WordPress, LAMP, Nextcloud, GitLab, Odoo)',
    accessAndSecurity: 'Confconsole para configuração rápida de rede e firewall UFW pré-ajustado',
    backupAndRestore: 'TKLBAM (TurnKey Backup and Migration) integrado com deduplicação e criptografia para Amazon S3',
  },
};

export const APP_HOSTS_PLATFORMS: Platform[] = attachDistroMedia(
  RAW_APP_HOSTS_PLATFORMS.map((p, index) => ({
    ...p,
    position: index + 1,
  }))
);

export function getAppHostMedia(id: string) {
  const item = APP_HOSTS_PLATFORMS.find((p) => p.id === id);
  if (!item) return undefined;
  return {
    visualCategory: item.visualCategory ?? 'os-storage',
    brandCode: item.brandCode ?? 'HST',
    accentHex: item.accentHex ?? '#14b8a6',
    imageCaption: item.imageCaption ?? item.focus,
    officialVideoChannelUrl: item.officialVideoChannelUrl,
    videos: item.videos ?? [],
  };
}
