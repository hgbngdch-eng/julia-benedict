import { Platform, VideoLink } from './types';
import { attachDistroMedia } from './distroMedia';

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
      { tag: 'Interface intuitiva', explanation: 'Gestão visual simples de arquivos, RAID e containers Docker sem terminal.' },
      { tag: 'Foco plug-and-play', explanation: 'Otimizado para mini-PCs, PCs reciclados e hardware ZimaBlade/ZimaCube.' },
      { tag: 'App Store integrada', explanation: 'Deploy rápido de Jellyfin, Immich, Nextcloud e serviços locais.' }
    ],
    examples: 'Nuvem pessoal doméstica, Mini-servidor multimídia, NAS simples com apps',
    detailedExamples: [
      { title: 'Nuvem Privada Familiar', description: 'Centralize fotos, mídia e compartilhamentos SMB em uma única interface web.' }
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
      { title: 'Listar containers', command: 'docker ps', description: 'Exibe aplicativos Docker rodando no ZimaOS.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem ZimaOS', description: 'Acesse zimaspace.com/zimaos ou github.com/IceWhaleTech/ZimaOS.' },
      { title: 'Gravar e iniciar', description: 'Grave em SSD/pendrive e conclua o assistente web.' }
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
      { tag: 'Experiência polished', explanation: 'Desktop web elegante e amigável voltado a qualquer nível de usuário.' },
      { tag: 'Umbrel App Store', explanation: 'Centenas de apps prontos (Immich, Jellyfin, Tailscale, nós Bitcoin).' },
      { tag: 'x86 e Raspberry Pi', explanation: 'Imagens oficiais dedicadas para Raspberry Pi 5 e mini-PCs x86_64.' }
    ],
    examples: 'Home server pessoal, Mídia/fotos privadas, Nós Bitcoin/Lightning',
    detailedExamples: [
      { title: 'Self-Hosting Descomplicado', description: 'Suba uma suíte inteira de privacidade em minutos sem editar YAML.' }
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
      { title: 'Instalar em Linux', command: 'curl -L https://umbrel.sh | bash', description: 'Script oficial para ambiente Linux compatível.' }
    ],
    installationSteps: [
      { title: 'Baixar umbrelOS', description: 'Acesse umbrel.com/ e escolha x86 ou Raspberry Pi.' },
      { title: 'Acessar umbrel.local', description: 'Crie sua conta e instale apps pela loja.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'UMB',
    accentHex: '#8b5cf6',
    imageCaption: 'Appliance elegante de self-hosting com loja de aplicativos de um clique.',
    videos: makeHostVideos('umbrelOS', 'umbrelOS home server app store'),
  },
  {
    id: 'yunohost-host',
    position: 3,
    name: 'YunoHost',
    focus: 'Plataforma host integrada baseada em Debian que simplifica auto-hospedagem com domínio, SSL, SSO e e-mail prontos.',
    advantages: [
      { tag: 'Tudo-em-um', explanation: 'Configura Nginx, Let’s Encrypt, DNS, LDAP/SSO e e-mail automaticamente.' },
      { tag: 'Diagnóstico integrado', explanation: 'Alerta problemas de DNS, portas, backups e segurança.' },
      { tag: 'Catálogo comunitário', explanation: 'Centenas de apps web pré-empacotados com atualização simples.' }
    ],
    examples: 'Servidor pessoal/coletivo de e-mail, Nextcloud, Blogs e ferramentas web',
    detailedExamples: [
      { title: 'Servidor Comunitário Completo', description: 'Hospede site, e-mail e nuvem privada com gestão única de usuários.' }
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
      { title: 'Rodar diagnóstico', command: 'sudo yunohost diagnosis run', description: 'Verifica saúde de DNS, portas e serviços.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO YunoHost', description: 'Acesse yunohost.org/ e baixe imagem ou script para Debian.' },
      { title: 'Executar postinstall', description: 'Configure domínio principal e administrador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'YNH',
    accentHex: '#14b8a6',
    imageCaption: 'Host integrado Debian com SSO, SSL automático, e-mail e loja de aplicativos.',
    videos: makeHostVideos('YunoHost', 'YunoHost self hosted server tutorial'),
  },
  {
    id: 'home-assistant-os',
    position: 4,
    name: 'Home Assistant OS (HAOS)',
    focus: 'Appliance Linux dedicado à automação residencial com Supervisor integrado, add-ons em um clique e backups automáticos.',
    advantages: [
      { tag: 'Supervisor + Add-ons', explanation: 'Instale Mosquitto, Zigbee2MQTT, Frigate e Node-RED facilmente.' },
      { tag: 'VM ou Raspberry Pi', explanation: 'Imagens prontas OVA, QCOW2, VMDK e SBCs.' },
      { tag: 'Updates OTA', explanation: 'Atualizações integradas para o Core, Supervisor e sistema base.' }
    ],
    examples: 'Automação residencial local, VM dedicada no Proxmox, Raspberry Pi 4/5',
    detailedExamples: [
      { title: 'Hub de Casa Inteligente', description: 'Passe dongle Zigbee/Thread via USB para VM HAOS isolada.' }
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
      { title: 'Informações do host', command: 'ha info', description: 'CLI nativa do Home Assistant OS.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem oficial', description: 'Acesse home-assistant.io/installation/.' },
      { title: 'Importar VM ou gravar SD', description: 'Acesse http://homeassistant.local:8123 após o boot.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'HAO',
    accentHex: '#0ea5e9',
    imageCaption: 'Appliance Linux otimizado para automação residencial e add-ons locais.',
    videos: makeHostVideos('Home Assistant OS', 'Home Assistant OS Proxmox VM install'),
  },
  {
    id: 'truenas-scale-os',
    position: 5,
    name: 'TrueNAS SCALE (OpenZFS)',
    focus: 'Appliance NAS corporativo integrado baseado em Debian + OpenZFS com compartilhamentos SMB/NFS/iSCSI, apps Docker e VMs.',
    advantages: [
      { tag: 'OpenZFS completo', explanation: 'Integridade de dados ponta a ponta, scrubs, RAIDZ e replicação.' },
      { tag: 'Apps & VMs', explanation: 'Execute containers Docker/Incus e VMs KVM no mesmo appliance.' },
      { tag: 'Edição Community', explanation: 'Gratuito e robusto tanto para homelabs quanto empresas.' }
    ],
    examples: 'NAS corporativo, Storage central de backups, Servidor de mídia + apps',
    detailedExamples: [
      { title: 'Storage Central ZFS', description: 'Sirva datastores NFS/iSCSI para clusters Proxmox e backups imutáveis.' }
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
      { title: 'Status dos pools', command: 'zpool status', description: 'Verifica saúde e scrubs dos pools OpenZFS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Community', description: 'Acesse truenas.com/download-truenas-community-edition/.' },
      { title: 'Instalar em SSD boot', description: 'Crie pool ZFS e apps via interface web HTTPS.' }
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
      { tag: 'Flexibilidade total', explanation: 'EXT4, Btrfs, XFS, MergerFS, SnapRAID e OpenZFS via plugin.' },
      { tag: 'omv-extras', explanation: 'Adiciona Docker Compose UI e utilitários avançados rapidamente.' }
    ],
    examples: 'NAS doméstico econômico, Servidor de mídia + Docker, File server SMB/NFS',
    detailedExamples: [
      { title: 'NAS Modular Debian', description: 'Combine discos de tamanhos diferentes com MergerFS + SnapRAID.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 4 GB Disco',
    hardwareRec: '4–8 GB RAM / 2+ núcleos / SSD Boot + HDDs',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes, Homelabbers e SMBs',
    subcategories: ['NAS', 'Leve', 'OpenSource'],
    repoUrl: 'https://github.com/openmediavault/openmediavault',
    downloadUrl: 'https://www.openmediavault.org/?page_id=1271',
    implementationGuide: 'Instale via ISO dedicada ou sobre Debian limpo.',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 30, personalUse: 98, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Reconfigurar OMV', command: 'sudo omv-firstaid', description: 'Repara rede e painel web via CLI.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO OMV', description: 'Acesse openmediavault.org e baixe a ISO estável.' },
      { title: 'Ativar omv-extras', description: 'Adicione plugins de Docker Compose e storage.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'OMV',
    accentHex: '#3b82f6',
    imageCaption: 'Appliance NAS modular Debian com suporte a Compose, MergerFS e SnapRAID.',
    videos: makeHostVideos('OpenMediaVault', 'OpenMediaVault NAS Docker Compose'),
  },
  {
    id: 'xigmanas',
    position: 7,
    name: 'XigmaNAS (FreeBSD / ZFS)',
    focus: 'Appliance NAS leve baseado em FreeBSD (ex-NAS4Free) focado em simplicidade, baixo consumo e OpenZFS.',
    advantages: [
      { tag: 'Embedded install', explanation: 'Pode rodar em pendrive/SSD pequeno mantendo sistema em RAM.' },
      { tag: 'OpenZFS + FreeBSD', explanation: 'Estabilidade de I/O e rede herdada do FreeBSD.' },
      { tag: 'Muito leve', explanation: 'Funciona bem em hardware modesto.' }
    ],
    examples: 'NAS doméstico econômico, Storage ZFS dedicado, Backup target SMB/NFS/iSCSI',
    detailedExamples: [
      { title: 'NAS FreeBSD Enxuto', description: 'Configure pools ZFS e compartilhamentos CIFS/NFS sem serviços pesados.' }
    ],
    hardwareMin: '2 GB RAM / 1 núcleo / 4 GB Boot',
    hardwareRec: '8 GB+ ECC RAM / 2+ núcleos / Discos ZFS',
    difficulty: 'Médio',
    targetAudience: 'Entusiastas FreeBSD e Homelabbers',
    subcategories: ['NAS', 'ZFS', 'BSD'],
    repoUrl: 'https://github.com/xigmanas',
    downloadUrl: 'https://www.xigmanas.com/xnaswp/index.php/download/',
    implementationGuide: 'Escolha versão Embedded ou Full no site oficial.',
    applicabilityMetrics: { enterpriseReady: 76, researchFocus: 35, personalUse: 88, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Altíssima' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Checar pool ZFS', command: 'zpool status', description: 'Verifica status dos pools ZFS.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO/IMG', description: 'Acesse xigmanas.com/xnaswp/index.php/download/.' },
      { title: 'Configurar pela web', description: 'Crie pools e compartilhamentos SMB/NFS.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'XGM',
    accentHex: '#f59e0b',
    imageCaption: 'Appliance NAS FreeBSD minimalista com OpenZFS e opção live-embedded.',
    videos: makeHostVideos('XigmaNAS', 'XigmaNAS FreeBSD ZFS NAS setup'),
  },
  {
    id: 'casaos-host',
    position: 8,
    name: 'CasaOS (IceWhale)',
    focus: 'Camada visual leve de nuvem pessoal e gestão de containers Docker instalável sobre Debian, Ubuntu ou Raspberry Pi OS.',
    advantages: [
      { tag: 'Simplicidade extrema', explanation: 'Transforma qualquer mini-PC em painel visual de apps em minutos.' },
      { tag: 'App Store comunitária', explanation: 'Instalação rápida de Jellyfin, Immich, Pi-hole e Nextcloud.' },
      { tag: 'Compatível com Docker', explanation: 'Importe e exporte arquivos docker-compose livremente.' }
    ],
    examples: 'Homelab iniciante, Mini-PCs x86, Raspberry Pi com apps self-hosted',
    detailedExamples: [
      { title: 'Dashboard sobre Debian/Ubuntu', description: 'Adicione interface moderna de apps sem trocar seu sistema operacional base.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Homelabbers',
    subcategories: ['HomeServer', 'Containers', 'Leve'],
    repoUrl: 'https://github.com/IceWhaleTech/CasaOS',
    downloadUrl: 'https://casaos.io/',
    installCommand: 'curl -fsSL https://get.casaos.io | sudo bash',
    implementationGuide: 'Instala sobre Debian/Ubuntu/Raspberry Pi OS já existente sem formatar discos.',
    applicabilityMetrics: { enterpriseReady: 25, researchFocus: 15, personalUse: 100, edgeComputing: 65 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: true, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar CasaOS', command: 'curl -fsSL https://get.casaos.io | sudo bash', description: 'Instalação automatizada em Linux Debian/Ubuntu.' }
    ],
    installationSteps: [
      { title: 'Preparar Debian/Ubuntu', description: 'Use uma instalação limpa com SSH habilitado.' },
      { title: 'Rodar script oficial', description: 'Execute o instalador e acesse pelo IP na porta 80.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CAS',
    accentHex: '#38bdf8',
    imageCaption: 'Painel leve de nuvem pessoal e apps Docker sobre Linux Debian/Ubuntu.',
    videos: makeHostVideos('CasaOS', 'CasaOS Docker home server tutorial'),
  },
  {
    id: 'runtipi-host',
    position: 9,
    name: 'RunTipi (Tipi)',
    focus: 'Orquestrador open-source pessoal de home server com app store de mais de 200 serviços pré-configurados em Docker.',
    advantages: [
      { tag: 'Reverse proxy integrado', explanation: 'Configuração automática de Traefik e HTTPS para seus apps.' },
      { tag: 'Atualizações simples', explanation: 'Atualize e faça backup de aplicativos diretamente pelo painel web.' },
      { tag: 'Totalmente open-source', explanation: 'Baseado em Docker Compose transparente e fácil de auditar.' }
    ],
    examples: 'Servidor doméstico de aplicativos, VPS pessoal multi-app',
    detailedExamples: [
      { title: 'VPS ou Home Server com 1 comando', description: 'Suba Immich, Vaultwarden, AdGuard e Nginx/Traefik em minutos.' }
    ],
    hardwareMin: '2 GB RAM / 1 núcleo / 15 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes e Self-Hosters',
    subcategories: ['HomeServer', 'Containers', 'Automação'],
    repoUrl: 'https://github.com/runtipi/runtipi',
    downloadUrl: 'https://runtipi.io/',
    installCommand: 'curl -L https://setup.runtipi.io | bash',
    implementationGuide: 'Instala facilmente em Ubuntu, Debian ou VPS Linux com Docker.',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 20, personalUse: 100, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar RunTipi', command: 'curl -L https://setup.runtipi.io | bash', description: 'Script oficial de instalação.' }
    ],
    installationSteps: [
      { title: 'Preparar host Linux', description: 'Use Debian/Ubuntu com portas 80/443 livres.' },
      { title: 'Executar instalador', description: 'Acesse o painel web para instalar aplicativos.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TPI',
    accentHex: '#a855f7',
    imageCaption: 'Host pessoal de aplicativos Docker com Traefik e loja de um clique.',
    videos: makeHostVideos('RunTipi', 'RunTipi self hosting Docker app store'),
  },
  {
    id: 'cosmos-host',
    position: 10,
    name: 'Cosmos Cloud',
    focus: 'Plataforma host self-hosted focada em segurança com reverse proxy, autenticação SSO, VPN Constellation e app store.',
    advantages: [
      { tag: 'Segurança embutida', explanation: 'Inclui HTTPS automático, rate limiting, Geo-block e SSO/2FA.' },
      { tag: 'VPN Mesh integrada', explanation: 'Acesso remoto criptografado aos apps via Constellation.' },
      { tag: 'Market de containers', explanation: 'Instale e isole aplicativos Docker rapidamente pela interface.' }
    ],
    examples: 'VPS/home server exposto com segurança, Centralização de containers',
    detailedExamples: [
      { title: 'Gateway Seguro para Self-Hosting', description: 'Substitua reverse proxy + VPN + painel Docker em uma única solução.' }
    ],
    hardwareMin: '1 GB RAM / 1 núcleo / 10 GB Disco',
    hardwareRec: '4 GB+ RAM / 2+ núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Self-Hosters e Admins de VPS',
    subcategories: ['HomeServer', 'Segurança', 'Containers'],
    repoUrl: 'https://github.com/azukaar/Cosmos-Server',
    downloadUrl: 'https://cosmos-cloud.io/',
    installCommand: 'curl -fsSL https://cosmos-cloud.io/get.sh | sudo -E bash -s',
    implementationGuide: 'Roda sobre Linux/Docker como container gerenciador ou instalador nativo.',
    applicabilityMetrics: { enterpriseReady: 62, researchFocus: 25, personalUse: 98, edgeComputing: 70 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: true },
    commands: [
      { title: 'Instalar Cosmos', command: 'curl -fsSL https://cosmos-cloud.io/get.sh | sudo -E bash -s', description: 'Instalador oficial recomendado.' }
    ],
    installationSteps: [
      { title: 'Rodar instalador', description: 'Execute em servidor Linux com Docker ou bare-metal.' },
      { title: 'Concluir wizard web', description: 'Configure domínio, SSL e políticas de segurança.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CSM',
    accentHex: '#6366f1',
    imageCaption: 'Host integrado com reverse proxy, autenticação SSO, VPN e loja Docker.',
    videos: makeHostVideos('Cosmos Cloud', 'Cosmos Cloud self hosted Docker tutorial'),
  },
  {
    id: 'startos',
    position: 11,
    name: 'StartOS (Start9)',
    focus: 'Sistema operacional de servidor pessoal soberano focado em privacidade, Tor/LAN HTTPS e marketplace de serviços locais.',
    advantages: [
      { tag: 'Soberania de dados', explanation: 'Rode serviços pessoais (senhas, notas, Bitcoin, arquivos) sob seu controle.' },
      { tag: 'Tor & SSL automático', explanation: 'Acesso remoto seguro sem abrir portas no roteador.' },
      { tag: 'Backups simples', explanation: 'Assistente integrado de backup criptografado para HD externo ou rede.' }
    ],
    examples: 'Servidor soberano residencial, Privacidade familiar, Nós Bitcoin/Nostr',
    detailedExamples: [
      { title: 'Servidor Pessoal Sem Nuvem', description: 'Substitua senhas, chat e backup em nuvem por serviços próprios em StartOS.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 64 GB SSD',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD NVMe 500 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Entusiastas de Privacidade e Usuários Domésticos',
    subcategories: ['HomeServer', 'Segurança', 'Moderno'],
    repoUrl: 'https://github.com/Start9Labs/start-os',
    downloadUrl: 'https://github.com/Start9Labs/start-os/releases',
    implementationGuide: 'ISOs para x86_64 e imagens Raspberry Pi disponíveis diretamente no GitHub Releases.',
    applicabilityMetrics: { enterpriseReady: 25, researchFocus: 30, personalUse: 98, edgeComputing: 55 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Boa' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: false },
    commands: [
      { title: 'Documentação Start9', command: 'open https://docs.start9.com/', description: 'Guias oficiais de setup e serviços.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO StartOS', description: 'Acesse github.com/Start9Labs/start-os/releases.' },
      { title: 'Gravar e iniciar', description: 'Siga o setup inicial no navegador em http://start.local.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ST9',
    accentHex: '#ef4444',
    imageCaption: 'Sistema host soberano com acesso Tor/LAN HTTPS e marketplace de privacidade.',
    videos: makeHostVideos('StartOS Start9', 'StartOS Start9 personal server setup'),
  },
  {
    id: 'freedombox',
    position: 12,
    name: 'FreedomBox (Debian)',
    focus: 'Servidor pessoal de privacidade mantido sobre Debian puro com interface web simplificada (Plinth) e apps prontos.',
    advantages: [
      { tag: 'Base Debian Pure Blend', explanation: 'Estabilidade e atualizações automáticas direto dos repositórios Debian.' },
      { tag: 'Foco em privacidade', explanation: 'WireGuard, Tor, Matrix, Radicale, Nextcloud e Samba prontos.' },
      { tag: 'Leve em ARM', explanation: 'Excelente opção para Raspberry Pi, Olimex e PCs antigos.' }
    ],
    examples: 'Servidor doméstico de privacidade, Comunicação segura familiar/coletiva',
    detailedExamples: [
      { title: 'Caixa de Privacidade Debian', description: 'Ative VPN, calendário, contatos e chat privado em poucos cliques.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 8 GB Disco',
    hardwareRec: '2–4 GB RAM / 2 núcleos / SSD 32 GB+',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes e Defensores de Software Livre',
    subcategories: ['HomeServer', 'Segurança', 'Estável'],
    repoUrl: 'https://salsa.debian.org/freedombox-team/freedombox',
    downloadUrl: 'https://www.freedombox.org/download/',
    implementationGuide: 'Disponível como imagem pronta ou instalável em Debian via `apt install freedombox`.',
    applicabilityMetrics: { enterpriseReady: 40, researchFocus: 30, personalUse: 95, edgeComputing: 75 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Instalar em Debian', command: 'sudo apt install freedombox', description: 'Transforma um servidor Debian em FreedomBox.' }
    ],
    installationSteps: [
      { title: 'Baixar imagem', description: 'Acesse freedombox.org/download/ e escolha x86 ou ARM.' },
      { title: 'Acessar Plinth UI', description: 'Finalize a criação de usuário e ative os apps desejados.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'FBX',
    accentHex: '#10b981',
    imageCaption: 'Appliance Debian Pure Blend focado em soberania digital e privacidade.',
    videos: makeHostVideos('FreedomBox', 'FreedomBox Debian personal server'),
  },
  {
    id: 'hexos',
    position: 13,
    name: 'HexOS',
    focus: 'Camada simplificada de gestão NAS e apps pessoais construída sobre a base sólida TrueNAS SCALE + OpenZFS.',
    advantages: [
      { tag: 'Base TrueNAS + ZFS', explanation: 'Mantém confiabilidade OpenZFS com experiência drasticamente mais simples.' },
      { tag: 'Setup automatizado', explanation: 'Configura pools, compartilhamentos e apps comuns em poucos cliques.' },
      { tag: 'Interface moderna', explanation: 'Voltada a usuários que acham o painel TrueNAS complexo demais.' }
    ],
    examples: 'NAS doméstico descomplicado, Backup familiar e servidor de mídia',
    detailedExamples: [
      { title: 'NAS Plug-and-Play com ZFS', description: 'Tenha segurança de RAIDZ e Immich/Plex sem dominar termos técnicos.' }
    ],
    hardwareMin: '8 GB RAM / 2 núcleos / 32 GB Boot SSD',
    hardwareRec: '16–32 GB RAM / 4+ núcleos / HDDs + NVMe',
    difficulty: 'Muito fácil',
    targetAudience: 'Iniciantes e Entusiastas Domésticos',
    subcategories: ['NAS', 'ZFS', 'HomeServer'],
    repoUrl: 'https://docs.hexos.com/',
    downloadUrl: 'https://docs.hexos.com/getting-started/installation/InstallGuide',
    implementationGuide: 'Produto comercial (licença paga) instalado via ISO dedicada baseada em TrueNAS SCALE.',
    applicabilityMetrics: { enterpriseReady: 45, researchFocus: 15, personalUse: 98, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: false, upload: false, cli: false },
    commands: [
      { title: 'Guia oficial', command: 'open https://docs.hexos.com/getting-started/installation/InstallGuide', description: 'Instruções de download da ISO e ativação.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO HexOS', description: 'Siga o Install Guide oficial em docs.hexos.com.' },
      { title: 'Vincular ao deck', description: 'Conclua o provisionamento guiado pelo navegador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'HEX',
    accentHex: '#14b8a6',
    imageCaption: 'Experiência simplificada de NAS e apps sobre o motor TrueNAS SCALE/OpenZFS.',
    videos: makeHostVideos('HexOS', 'HexOS TrueNAS SCALE review setup'),
  },
  {
    id: 'rockstor',
    position: 14,
    name: 'Rockstor (Btrfs NAS)',
    focus: 'Appliance NAS e servidor de aplicativos (Rock-ons em Docker) baseado em openSUSE + sistema de arquivos Btrfs.',
    advantages: [
      { tag: 'Btrfs nativo', explanation: 'Snapshots, compressão, scrub e expansão flexível de discos.' },
      { tag: 'Rock-ons (Docker)', explanation: 'Loja integrada de aplicativos containerizados (Plex, Nextcloud, etc.).' },
      { tag: 'Base openSUSE', explanation: 'Estabilidade corporativa com opções de canal Testing/Stable.' }
    ],
    examples: 'NAS SMB/NFS com Btrfs, Servidor doméstico de apps Rock-ons',
    detailedExamples: [
      { title: 'NAS Flexível Btrfs', description: 'Expanda pools adicionando discos conforme a demanda cresce.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Boot',
    hardwareRec: '8–16 GB RAM / 4 núcleos / SSD + HDDs Btrfs',
    difficulty: 'Médio',
    targetAudience: 'Homelabbers e SMBs',
    subcategories: ['NAS', 'HomeServer', 'OpenSource'],
    repoUrl: 'https://github.com/rockstor/rockstor-core',
    downloadUrl: 'https://rockstor.com/downloads.html',
    implementationGuide: 'Disponível como instalador ISO oficial em rockstor.com/downloads.html (com suporte a x86_64 e ARM64).',
    applicabilityMetrics: { enterpriseReady: 72, researchFocus: 35, personalUse: 88, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Checar pools Btrfs', command: 'sudo btrfs filesystem show', description: 'Exibe pools e discos gerenciados.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO Rockstor', description: 'Acesse rockstor.com/downloads.html.' },
      { title: 'Criar pool e shares', description: 'Configure via interface web após o primeiro boot.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'RCK',
    accentHex: '#22c55e',
    imageCaption: 'Appliance NAS openSUSE/Btrfs com suporte a apps Docker (Rock-ons).',
    videos: makeHostVideos('Rockstor', 'Rockstor Btrfs NAS Rock-ons tutorial'),
  },
  {
    id: 'easynas',
    position: 15,
    name: 'EasyNAS',
    focus: 'Appliance NAS open-source simples baseado em openSUSE e Btrfs para compartilhamento de arquivos e backups.',
    advantages: [
      { tag: 'Simples e direto', explanation: 'Interface focada exclusivamente em gestão fácil de storage Btrfs.' },
      { tag: 'Snapshots fáceis', explanation: 'Crie pontos de restauração para compartilhamentos SMB/NFS.' },
      { tag: 'Base openSUSE', explanation: 'Baixo overhead e ampla compatibilidade de drivers.' }
    ],
    examples: 'File server doméstico/SMB, Backup simples de rede local',
    detailedExamples: [
      { title: 'NAS Btrfs Descomplicado', description: 'Suba compartilhamentos SMB/NFS em minutos em hardware dedicado.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 16 GB Disco',
    hardwareRec: '4–8 GB RAM / 2–4 núcleos / Discos Btrfs',
    difficulty: 'Fácil',
    targetAudience: 'Iniciantes e Pequenos Escritórios',
    subcategories: ['NAS', 'OpenSource', 'Leve'],
    repoUrl: 'https://github.com/easysysio/EasyNAS',
    downloadUrl: 'https://easynas.org/',
    implementationGuide: 'ISOs e downloads disponíveis via easynas.org e SourceForge oficial.',
    applicabilityMetrics: { enterpriseReady: 55, researchFocus: 20, personalUse: 85, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: false, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Info de volumes', command: 'sudo btrfs filesystem df /', description: 'Verifica uso do volume Btrfs.' }
    ],
    installationSteps: [
      { title: 'Baixar ISO EasyNAS', description: 'Acesse easynas.org/.' },
      { title: 'Acessar painel web', description: 'Configure pools, usuários e compartilhamentos.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'ESN',
    accentHex: '#84cc16',
    imageCaption: 'Appliance NAS leve baseado em openSUSE e Btrfs.',
    videos: makeHostVideos('EasyNAS', 'EasyNAS Btrfs NAS setup'),
  },
  {
    id: 'nethserver',
    position: 16,
    name: 'NethServer 8',
    focus: 'Plataforma host corporativa SMB modular baseada em containers Podman rootless com e-mail, AD, Nextcloud, VoIP e monitoramento.',
    advantages: [
      { tag: 'Clusters multi-nó', explanation: 'Adicione vários servidores Linux ao mesmo painel centralizado.' },
      { tag: 'Podman rootless', explanation: 'Módulos isolados com backups automáticos e fácil migração entre nós.' },
      { tag: 'Foco SMB completo', explanation: 'Samba AD, e-mail, Nextcloud, Mattermost e backup em uma única interface.' }
    ],
    examples: 'Servidor tudo-em-um para PMEs, Alternativa local ao Microsoft 365/Google Workspace',
    detailedExamples: [
      { title: 'Suíte Empresarial Self-Hosted', description: 'Centralize identidade, arquivos, e-mail e chat em cluster leve.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '8–16 GB RAM / 4+ núcleos / SSD',
    difficulty: 'Médio',
    targetAudience: 'PMEs, MSPs e Sysadmins',
    subcategories: ['Enterprise', 'HomeServer', 'Containers'],
    repoUrl: 'https://github.com/NethServer/ns8-core',
    downloadUrl: 'https://www.nethserver.org/download/',
    implementationGuide: 'Instale sobre Rocky Linux, AlmaLinux ou Debian limpos usando o script oficial NS8.',
    applicabilityMetrics: { enterpriseReady: 90, researchFocus: 25, personalUse: 72, edgeComputing: 50 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status cluster NS8', command: 'systemctl status ns8-*', description: 'Verifica serviços do nó NethServer 8.' }
    ],
    installationSteps: [
      { title: 'Baixar guia/ISO', description: 'Acesse nethserver.org/download/.' },
      { title: 'Criar cluster no painel', description: 'Instale módulos pela Software Center web.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'NS8',
    accentHex: '#0ea5e9',
    imageCaption: 'Host modular SMB sobre Podman rootless com AD, e-mail, Nextcloud e backup.',
    videos: makeHostVideos('NethServer 8', 'NethServer 8 tutorial Podman cluster'),
  },
  {
    id: 'univention-ucs',
    position: 17,
    name: 'Univention Corporate Server (UCS)',
    focus: 'Plataforma host empresarial baseada em Debian unindo gestão centralizada de identidade (AD/IAM/SSO) e App Center.',
    advantages: [
      { tag: 'Substituto AD/IAM', explanation: 'Samba AD, LDAP, Kerberos e SSO/OIDC prontos fora da caixa.' },
      { tag: 'App Center corporativo', explanation: 'Integre Nextcloud, OwnCloud, Mattermost, Open-Xchange e Kopano.' },
      { tag: 'Core Edition grátis', explanation: 'Edição completa gratuita para educação, labs e pequenas equipes.' }
    ],
    examples: 'Portal de identidade corporativa, Escolas, Alternativa aberta ao Active Directory',
    detailedExamples: [
      { title: 'IAM + Apps Integrados', description: 'Provisione usuários uma vez e dê SSO automático em todos os apps do App Center.' }
    ],
    hardwareMin: '4 GB RAM / 2 núcleos / 40 GB Disco',
    hardwareRec: '8–16 GB RAM / 4+ núcleos / SSD',
    difficulty: 'Médio',
    targetAudience: 'Admins Enterprise, Escolas e Setor Público',
    subcategories: ['Enterprise', 'HomeServer', 'Estável'],
    repoUrl: 'https://github.com/univention/univention-corporate-server',
    downloadUrl: 'https://www.univention.com/products/ucase/download/',
    implementationGuide: 'Disponível como ISO ou imagem VM (OVA/VMDK/QCOW2) no portal oficial Univention.',
    applicabilityMetrics: { enterpriseReady: 94, researchFocus: 30, personalUse: 55, edgeComputing: 35 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Status do domínio UCS', command: 'sudo univention-check-templates', description: 'Valida integridade das configurações do domínio.' }
    ],
    installationSteps: [
      { title: 'Baixar UCS Core', description: 'Acesse univention.com e escolha ISO ou VM image.' },
      { title: 'Configurar domínio', description: 'Defina papel Primary Directory Node e instale apps no App Center.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'UCS',
    accentHex: '#ef4444',
    imageCaption: 'Host empresarial Debian com identidade AD/SSO e App Center integrado.',
    videos: makeHostVideos('Univention UCS', 'Univention Corporate Server UCS AD App Center'),
  },
  {
    id: 'cloudron',
    position: 18,
    name: 'Cloudron',
    focus: 'Plataforma host turnkey de auto-hospedagem que automatiza instalação, SSL, backups, e-mail e updates de apps web.',
    advantages: [
      { tag: 'Experiência SaaS própria', explanation: 'Backups criptografados automáticos e atualizações sem downtime.' },
      { tag: 'E-mail e DNS integrados', explanation: 'Configura DKIM, SPF e certificados via APIs Cloudflare/Route53.' },
      { tag: 'Grátis até 2 apps', explanation: 'Permite testar gratuitamente em qualquer VPS Ubuntu LTS.' }
    ],
    examples: 'Servidores web de agências/equipes, Alternativa gerenciada ao Coolify/YunoHost',
    detailedExamples: [
      { title: 'PaaS Self-Hosted Turnkey', description: 'Administre dezenas de aplicativos críticos sem tocar em configuração Nginx.' }
    ],
    hardwareMin: '2 GB RAM / 2 núcleos / 20 GB Disco',
    hardwareRec: '4–16 GB RAM / 4 núcleos / SSD',
    difficulty: 'Fácil',
    targetAudience: 'Equipes, Agências e Self-Hosters',
    subcategories: ['HomeServer', 'Automação', 'Enterprise'],
    repoUrl: 'https://git.cloudron.io/cloudron/box',
    downloadUrl: 'https://www.cloudron.io/install.html',
    installCommand: 'wget https://cloudron.io/cloudron-setup && chmod +x cloudron-setup && sudo ./cloudron-setup',
    implementationGuide: 'Requer Ubuntu Server LTS limpo; até 2 aplicativos gratuitos (plano pago para ilimitado).',
    applicabilityMetrics: { enterpriseReady: 88, researchFocus: 20, personalUse: 88, edgeComputing: 45 },
    metrics: { tokensPerSec: 'N/A', vramUsage: 'N/A', latency: 'Baixa', efficiency: 'Alta' },
    deployMethods: { dragNDrop: false, autoDeploy: true, ftp: true, upload: true, cli: true },
    commands: [
      { title: 'Setup Cloudron', command: 'sudo ./cloudron-setup', description: 'Instala todos os serviços em Ubuntu LTS limpo.' }
    ],
    installationSteps: [
      { title: 'Subir Ubuntu LTS', description: 'Provisione VM ou VPS limpa com domínio apontado.' },
      { title: 'Executar instalador', description: 'Siga cloudron.io/install.html e finalize via navegador.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'CLD',
    accentHex: '#3b82f6',
    imageCaption: 'Plataforma host turnkey com backups, DNS, e-mail e app store automatizados.',
    videos: makeHostVideos('Cloudron', 'Cloudron self hosted server tutorial'),
  },
  {
    id: 'turnkey-linux',
    position: 19,
    name: 'TurnKey Linux',
    focus: 'Biblioteca clássica de mais de 100 appliances virtuais prontos baseados em Debian (LAMP, Nextcloud, GitLab, WordPress, etc.).',
    advantages: [
      { tag: 'Pronto para uso', explanation: 'Imagens ISO, OVA, LXC e Docker pré-configuradas com hardening básico.' },
      { tag: 'Integração Proxmox', explanation: 'Templates TurnKey podem ser baixados diretamente dentro do Proxmox VE.' },
      { tag: 'Backup TKLBAM', explanation: 'Ferramenta nativa para backup/restauração rápida de appliances.' }
    ],
    examples: 'Templates LXC no Proxmox, Laboratórios rápidos, Servidores de serviço único',
    detailedExamples: [
      { title: 'Appliances LXC Instantâneos', description: 'Implante serviços individuais no Proxmox em segundos sem setup manual.' }
    ],
    hardwareMin: '512 MB RAM / 1 núcleo / 4 GB Disco',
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
      { title: 'Painel de config', command: 'confconsole', description: 'Utilitário TUI para rede, SSH e status do appliance.' }
    ],
    installationSteps: [
      { title: 'Escolher appliance', description: 'Acesse turnkeylinux.org/ ou a lista de templates LXC do Proxmox.' },
      { title: 'Concluir inithooks', description: 'Defina senhas, domínio e e-mail no primeiro boot.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'TKL',
    accentHex: '#f59e0b',
    imageCaption: 'Biblioteca de mais de 100 appliances Debian/LXC prontos para deploy imediato.',
    videos: makeHostVideos('TurnKey Linux', 'TurnKey Linux Proxmox LXC appliance'),
  },
  {
    id: 'nextcloud-aio',
    position: 20,
    name: 'Nextcloud All-in-One (AIO)',
    focus: 'Host oficial integrado do Nextcloud reunindo arquivos, fotos, Office, Talk, backups Borg e atualizações em um único painel.',
    advantages: [
      { tag: 'Stack oficial completa', explanation: 'Inclui Collabora/OnlyOffice, Talk, Imaginary, Redis e ClamAV pré-integrados.' },
      { tag: 'Backups Borg integrados', explanation: 'Backup incremental criptografado gerenciado direto pela interface master.' },
      { tag: 'Updates simplificados', explanation: 'Atualização coordenada de todos os containers dependentes.' }
    ],
    examples: 'Nuvem privada empresarial/familiar, Substituto Google Drive/Workspace',
    detailedExamples: [
      { title: 'Workspace Privado Completo', description: 'Hospede documentos, vídeo-chamadas e sincronização de fotos em um só host.' }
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
      { title: 'Subir Mastercontainer', command: 'docker run --sig-proxy=false --name nextcloud-aio-mastercontainer --restart always -p 8080:8080 -v nextcloud_aio_mastercontainer:/mnt/docker-aio-config -v /var/run/docker.sock:/var/run/docker.sock:ro nextcloud/all-in-one:latest', description: 'Inicia painel mestre Nextcloud AIO.' }
    ],
    installationSteps: [
      { title: 'Apontar domínio DNS', description: 'Configure registro A/AAAA para o IP do servidor.' },
      { title: 'Iniciar Mastercontainer', description: 'Acesse a porta 8080 e habilite os serviços desejados.' }
    ],
    visualCategory: 'os-storage',
    brandCode: 'NCA',
    accentHex: '#0284c7',
    imageCaption: 'Suíte oficial Nextcloud AIO com Office, Talk, backups Borg e updates integrados.',
    videos: makeHostVideos('Nextcloud AIO', 'Nextcloud All in One Docker setup'),
  }
];

export const APP_HOSTS_PLATFORMS: Platform[] = attachDistroMedia(RAW_APP_HOSTS_PLATFORMS);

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
